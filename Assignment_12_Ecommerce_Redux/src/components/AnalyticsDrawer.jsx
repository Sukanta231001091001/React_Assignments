import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { X, Activity, Trash2 } from 'lucide-react';
import { clearLogs } from '../features/analytics/analyticsSlice';

export default function AnalyticsDrawer({ isOpen, onClose }) {
  const dispatch = useDispatch();
  const { logs, totalDispatched } = useSelector((state) => state.analytics);

  if (!isOpen) return null;

  return (
    <div className="drawer-backdrop" onClick={onClose}>
      <aside className="drawer-panel" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-header">
          <div className="drawer-title-group">
            <Activity size={20} />
            <h2>Custom Middleware Inspector</h2>
          </div>
          <button type="button" className="icon-close" onClick={onClose} aria-label="Close inspector">
            <X size={20} />
          </button>
        </div>

        <div className="inspector-meta">
          <span>Total Dispatched Actions: <strong>{totalDispatched}</strong></span>
          <button type="button" className="btn-secondary-sm" onClick={() => dispatch(clearLogs())}>
            <Trash2 size={13} /> Clear
          </button>
        </div>

        <div className="drawer-body">
          {logs.length === 0 ? (
            <div className="empty-state-box">
              <Activity size={36} />
              <p>No actions logged yet.</p>
              <span>Interact with products, cart, or auth to inspect live Redux middleware traces.</span>
            </div>
          ) : (
            <div className="logs-list">
              {logs.map((entry) => (
                <div key={entry.id} className={`log-row status-${entry.status}`}>
                  <div className="log-top">
                    <code>{entry.type}</code>
                    <span className={`log-badge ${entry.status}`}>{entry.status}</span>
                  </div>
                  <div className="log-bottom">
                    <span>Payload: {entry.meta}</span>
                    <span>{entry.timestamp}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}
