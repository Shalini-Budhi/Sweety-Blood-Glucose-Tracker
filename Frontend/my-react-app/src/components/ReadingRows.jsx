
import { slotNames, prettyDate } from "../utils/localReadings";

export function ReadingRows({ readings = [], actions }) {
  if (!readings || readings.length === 0) {
    return (
      <p className="empty-message">
        No readings available yet.
      </p>
    );
  }

  return (
    <div className="reading-list">
      {readings.map((reading) => {
        const readingId = reading._id || reading.id;

        return (
          <div
            className="reading-row"
            key={readingId}
          >
            <div className="reading-info">
              <strong>
                {slotNames[reading.slot] || reading.slot}
              </strong>

              <p>
                {prettyDate(reading.date)}
              </p>
            </div>

            <strong className="reading-value">
              {reading.value} mg/dl
            </strong>

            {actions && (
              <div className="reading-actions">
                {actions.edit && (
                  <button
                    type="button"
                    onClick={() => actions.edit(reading)}
                  >
                    Edit
                  </button>
                )}

                {actions.remove && (
                  <button
                    type="button"
                    onClick={() => actions.remove(readingId)}
                  >
                    Delete
                  </button>
                )}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
