
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import { today } from "../utils/localReadings";
import { addReading, updateReading } from "../api/readingApi";
import { useAuth } from "../context/AuthContext";

export default function AddReading() {
  const navigate = useNavigate();
  const location = useLocation();

  const { token } = useAuth();

  const reading = location.state?.reading;

  const [form, setForm] = useState({
    date: reading?.date || today(),
    slot: reading?.slot || "fasting",
    value: reading?.value ?? "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError("");
  }

  async function handleSubmit(e) {
    e.preventDefault();

    const glucose = Number(form.value);

    if (
      form.value === "" ||
      !Number.isInteger(glucose) ||
      glucose < 40 ||
      glucose > 600
    ) {
      setError("Value must be between 40 and 600 mg/dl.");
      return;
    }

    if (!form.date || form.date > today()) {
      setError("Date cannot be in the future.");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const readingData = {
        date: form.date,
        slot: form.slot,
        value: glucose,
      };

      if (reading) {
        await updateReading(
          reading.id || reading._id,
          readingData,
          token
        );
      } else {
        await addReading(readingData, token);
      }

      navigate("/readings");

    } catch (error) {
      setError(error.message);

    } finally {
      setLoading(false);
    }
  }

  function handleCancel() {
    navigate("/readings");
  }

  return (
    <section className="form-page">
      <h1>
        <span className="heading-icon">＋</span>
        {reading ? "Edit" : "Add"} Blood Glucose Reading
      </h1>

      <form
        className="reading-form"
        onSubmit={handleSubmit}
      >
        <div className="form-two">
          <label>
            Date

            <input
              type="date"
              name="date"
              max={today()}
              value={form.date}
              onChange={handleChange}
            />
          </label>

          <label>
            Time Slot

            <select
              name="slot"
              value={form.slot}
              onChange={handleChange}
            >
              <option value="fasting">
                Morning (Fasting)
              </option>

              <option value="breakfast">
                After Breakfast
              </option>

              <option value="lunch">
                After Lunch
              </option>

              <option value="dinner">
                After Dinner
              </option>
            </select>
          </label>
        </div>

        <label>
          Value (mg/dl)

          <input
            type="number"
            name="value"
            min="40"
            max="600"
            step="1"
            placeholder="Enter glucose value"
            value={form.value}
            onChange={handleChange}
          />
        </label>

        {error && (
          <div className="validation">
            ⚠ {error}
          </div>
        )}

        <button
          type="submit"
          className="primary-btn full"
          disabled={loading}
        >
          {loading
            ? "Saving..."
            : reading
              ? "Update Reading"
              : "Save Reading"}
        </button>

        <button
          type="button"
          className="outline-btn full"
          onClick={handleCancel}
        >
          Cancel
        </button>
      </form>
    </section>
  );
}
