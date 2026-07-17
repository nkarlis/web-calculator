import { useCallback, useEffect, useState } from "react";
import { fetchPagingHistory } from "../api/client";
import "./HistoryPanel.css";

const PAGE_SIZE = 8;

const formatHistoryTimestamp = (timestamp) => {
  const date = new Date(timestamp);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  const hours = date.getHours();
  const minutes = String(date.getMinutes()).padStart(2, "0");
  const seconds = String(date.getSeconds()).padStart(2, "0");
  const hour12 = hours % 12 || 12;
  const ampm = hours >= 12 ? "PM" : "AM";

  return `${year}/${month}/${day}, ${hour12}:${minutes}:${seconds} ${ampm}`;
};

const HistoryPanel = ({ refreshKey }) => {
  const [history, setHistory] = useState([]);
  const [page, setPage] = useState(0);
  const [count, setCount] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);

  const loadHistory = useCallback(async () => {
    setLoading(true);
    const pageData = await fetchPagingHistory(page, PAGE_SIZE);
    setHistory(pageData.content);
    setCount(pageData.totalElements);
    setTotalPages(Math.max(1, pageData.totalPages));
    setLoading(false);
  }, [page]);

  useEffect(() => {
    loadHistory();
  }, [loadHistory, refreshKey]);

  return (
    <aside className="history-panel">
      <div className="history-header">
        <h2>History</h2>
        <span className="history-count history-badge">
          {count} {count === 1 ? "calculation" : "calculations"}
        </span>
      </div>

      {loading ? (
        <div className="history-empty" role="status">
          <span className="history-empty__icon history-empty__icon--loading" aria-hidden="true" />
          <span className="history-empty__title">Loading history</span>
          <span className="history-empty__hint">Fetching your saved calculations…</span>
        </div>
      ) : history.length === 0 ? (
        <div className="history-empty">
          <span className="history-empty__icon" aria-hidden="true">
            ∅
          </span>
          <span className="history-empty__title">No calculations yet</span>
          <span className="history-empty__hint">
            Press equals on the calculator to save results here
          </span>
        </div>
      ) : (
        <div className="history-list-wrap">
          <ul className="history-list">
            {history.map((item) => (
              <li key={item.id}>
                <div className="history-row">
                  <span className="history-expression">{item.calculation}</span>
                  <span className="history-equals">=</span>
                  <span className="history-result">{item.result}</span>
                </div>
                <span className="history-time history-badge">
                  {item.timestamp ? formatHistoryTimestamp(item.timestamp) : ""}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="history-pagination">
        <button
          type="button"
          onClick={() => setPage((p) => Math.max(0, p - 1))}
          disabled={page === 0}
        >
          Prev
        </button>
        <span className="history-pagination__page">
          {page + 1} / {totalPages}
        </span>
        <button
          type="button"
          onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
          disabled={page >= totalPages - 1}
        >
          Next
        </button>
      </div>
    </aside>
  );
};

export default HistoryPanel;
