
import { useEffect, useState } from "react";

import { useNavigate } from "react-router-dom";

import { useAuth } from "../context/AuthContext";
import { getReadings } from "../api/readingApi";

import { ReadingRows } from "../components/ReadingRows";
import { today } from "../utils/localReadings";


export default function Dashboard() {
  const navigate = useNavigate();
  const { token, user } = useAuth();

  const [readings, setReadings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadDashboard() {
      if (!token) {
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError("");

        const data = await getReadings(token);

        setReadings(Array.isArray(data) ? data : []);
      } catch (err) {
        setError(err.message || "Unable to load readings.");
      } finally {
        setLoading(false);
      }
    }

    loadDashboard();
  }, [token]);

  const currentMonth = today().slice(0, 7);

  const monthReadings = readings.filter(
    (reading) => reading.date?.slice(0, 7) === currentMonth
  );

  const totalReadings = monthReadings.length;

  const average =
    totalReadings > 0
      ? Math.round(
          monthReadings.reduce(
            (sum, reading) => sum + Number(reading.value),
            0
          ) / totalReadings
        )
      : 0;

  const latestReading = [...readings].sort(
    (a, b) => b.date.localeCompare(a.date)
  )[0];

  return (
    <section className="dashboard-page">

      <div className="dashboard-heading">
        <div>
          <h1>Dashboard</h1>
          <p>Welcome back, {user?.name || "User"}!</p>
        </div>

        <button
          type="button"
          onClick={() => navigate("/add-reading")}
        >
          + Add Reading
        </button>
      </div>

      {error && (
        <p className="validation">{error}</p>
      )}

      {loading ? (
        <p>Loading dashboard...</p>
      ) : (
        <>
          <div className="dashboard-stats">

            <div className="stat-card">
              <h3>Latest Reading</h3>
              <h2>
                {latestReading
                  ? `${latestReading.value} mg/dl`
                  : "--"}
              </h2>
            </div>

            <div className="stat-card">
              <h3>Total Readings</h3>
              <h2>{totalReadings}</h2>
            </div>

            <div className="stat-card">
              <h3>Monthly Average</h3>
              <h2>
                {totalReadings > 0 ? `${average} mg/dl` : "--"}
              </h2>
            </div>

          </div>

          <div className="recent-readings">
            <h2>Recent Readings</h2>

            <ReadingRows
              readings={[...readings]
                .sort((a, b) => b.date.localeCompare(a.date))
                .slice(0, 5)}
            />

            <button
              type="button"
              onClick={() => navigate("/readings")}
            >
              View All Readings
            </button>
          </div>
        </>
      )}

    </section>
  );
}
