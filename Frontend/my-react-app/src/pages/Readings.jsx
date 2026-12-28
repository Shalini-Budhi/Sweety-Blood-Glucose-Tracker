
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  getReadings,
  deleteReading,
} from "../api/readingApi";

import { useAuth } from "../context/AuthContext";
import { today } from "../utils/localReadings";

// Import ReadingRows only once
import { ReadingRows } from "../components/ReadingRows";

export default function Readings() {
  const navigate = useNavigate();
  const { token } = useAuth();

  const [readings, setReadings] = useState([]);
  const [filter, setFilter] = useState("month");
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const perPage = 6;

  // Fetch readings from backend
  async function loadReadings() {
    try {
      setLoading(true);
      setError("");

      const data = await getReadings(token);

      setReadings(Array.isArray(data) ? data : []);

    } catch (err) {
      setError(err.message || "Failed to load readings.");
    } finally {
      setLoading(false);
    }
  }

  // Load readings when token changes
  useEffect(() => {
    if (token) {
      loadReadings();
    } else {
      setReadings([]);
      setLoading(false);
    }
  }, [token]);

  // Filter readings
  const filteredReadings = readings.filter((reading) => {
    if (filter === "month") {
      return reading.date?.slice(0, 7) === today().slice(0, 7);
    }

    if (filter === "all") {
      return true;
    }

    return reading.date === filter;
  });

  // Sort latest readings first
  const sortedReadings = [...filteredReadings].sort(
    (a, b) => b.date.localeCompare(a.date)
  );

  // Pagination
  const totalPages = Math.max(
    1,
    Math.ceil(sortedReadings.length / perPage)
  );

  const currentPage = Math.min(page, totalPages);

  const currentReadings = sortedReadings.slice(
    (currentPage - 1) * perPage,
    currentPage * perPage
  );

  // Delete reading
  async function handleDelete(id) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this reading?"
    );

    if (!confirmed) return;

    try {
      setError("");

      await deleteReading(id, token);

      await loadReadings();

      setPage(1);

    } catch (err) {
      setError(err.message || "Failed to delete reading.");
    }
  }

  // Edit reading
  function handleEdit(reading) {
    navigate("/add-reading", {
      state: { reading },
    });
  }

  return (
    <section className="list-page">

      {/* Page heading */}
      <div className="list-heading">
        <h1>
          <span className="heading-icon">▦</span>
          My Readings
        </h1>

        <select
          value={filter}
          onChange={(e) => {
            setFilter(e.target.value);
            setPage(1);
          }}
        >
          <option value="month">This Month</option>
          <option value="all">All Readings</option>
          <option value={today()}>Today</option>
        </select>
      </div>

      {/* Loading */}
      {loading && (
        <p>Loading readings...</p>
      )}

      {/* Error */}
      {error && (
        <div className="validation">
          {error}
        </div>
      )}

      {/* Reading list */}
      {!loading && (
        <>
          <ReadingRows
            readings={currentReadings}
            actions={{
              edit: handleEdit,
              remove: handleDelete,
            }}
          />

          {/* Pagination */}
          {sortedReadings.length > 0 && (
            <div className="pagination">

              <button
                type="button"
                disabled={currentPage === 1}
                onClick={() =>
                  setPage((previous) => Math.max(1, previous - 1))
                }
              >
                ‹
              </button>

              <span>
                Page {currentPage} of {totalPages}
              </span>

              <button
                type="button"
                disabled={currentPage === totalPages}
                onClick={() =>
                  setPage((previous) =>
                    Math.min(totalPages, previous + 1)
                  )
                }
              >
                ›
              </button>

            </div>
          )}
        </>
      )}

    </section>
  );
}
