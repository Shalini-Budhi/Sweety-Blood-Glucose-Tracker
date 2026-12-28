
import { useEffect, useState } from "react";

import { getReport } from "../api/reportApi";
import { useAuth } from "../context/AuthContext";

import {
  prettyDate,
  slotNames,
  today,
} from "../utils/localReadings";

const tabs = [
  { id: "daily", label: "Daily" },
  { id: "month-to-date", label: "Month-to-Date" },
  { id: "monthly", label: "Monthly" },
];

export default function Reports() {
  const { token } = useAuth();

  const [tab, setTab] = useState("daily");
  const [date, setDate] = useState(today());

  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Call the selected backend report API
  async function handleGetReport() {
    try {
      setLoading(true);
      setError("");

      const data = await getReport(tab, date, token);

      setReport(data);

    } catch (error) {
      setReport(null);
      setError(error.message);

    } finally {
      setLoading(false);
    }
  }

  // Generate initial report and refresh when tab/date changes
  useEffect(() => {
    if (token) {
      handleGetReport();
    }
  }, [tab, date, token]);

  const readings = report?.readings || [];

  const cards = [
    {
      label: "Highest",
      value: report?.highest ?? "—",
    },
    {
      label: "Lowest",
      value: report?.lowest ?? "—",
    },
    {
      label: "Average",
      value: report?.average ?? "—",
    },
    {
      label: "Readings",
      value: report?.totalReadings ?? 0,
    },
  ];

  return (
    <section className="reports-page">
      <h1>
        <span className="heading-icon">▥</span>
        Reports
      </h1>

      {/* Report tabs */}
      <div className="report-controls">
        <div className="tabs">
          {tabs.map((item) => (
            <button
              key={item.id}
              className={tab === item.id ? "selected" : ""}
              onClick={() => setTab(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="date-action">
          <input
            type="date"
            max={today()}
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />

          <button
            className="primary-btn"
            onClick={handleGetReport}
            disabled={loading}
          >
            {loading ? "Loading..." : "Get Report"}
          </button>
        </div>
      </div>

      {error && (
        <div className="validation">
          {error}
        </div>
      )}

      {/* Report statistics */}
      <div className="stats-grid report-stats">
        {cards.map((card) => (
          <div className="report-stat" key={card.label}>
            <p>{card.label}</p>

            <strong>{card.value}</strong>

            {card.label !== "Readings" && (
              <small>mg/dl</small>
            )}
          </div>
        ))}
      </div>

      {/* Report details */}
      <div className="report-bottom">
        <section className="panel report-table">
          <h2>
            {tab === "daily"
              ? `Readings for ${prettyDate(date)}`
              : tab === "month-to-date"
                ? `Month-to-date: ${report?.startDate || ""} – ${report?.endDate || ""}`
                : `Previous month: ${report?.startDate || ""} – ${report?.endDate || ""}`}
          </h2>

          {loading ? (
            <p>Generating report...</p>
          ) : report?.totalReadings > 0 ? (
            tab === "daily" ? (
              <div className="reading-list">
                {readings.map((reading) => (
                  <div key={reading._id}>
                    <span>
                      {slotNames[reading.slot] || reading.slot}
                    </span>

                    <b>{reading.value} mg/dl</b>
                  </div>
                ))}
              </div>
            ) : (
              <p>
                Total {report.totalReadings} readings
                included in this report.
              </p>
            )
          ) : (
            <p className="empty">
              No readings available for this report.
              Add your first reading to get started.
            </p>
          )}
        </section>
      </div>
    </section>
  );
}
