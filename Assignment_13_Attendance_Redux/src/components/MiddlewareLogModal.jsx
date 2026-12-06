import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Activity, X, Trash2 } from 'lucide-react';
import { clearLogs } from '../features/analytics/analyticsSlice';

export default function MiddlewareLogModal({ isOpen, onClose }) {
  const dispatch = useDispatch();
  const { logs, totalActions } = useSelector((state) => state.analytics);

  if (!isOpen) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <div className="modal-title">
            <Activity size={18} />
            <h3>Redux Middleware Monitor ({totalActions} actions)</h3>
          </div>
          <div className="btn-row">
            <button type="button" className="btn-secondary-sm" onClick={() => dispatch(clearLogs())}>
              <Trash2 size={13} /> Clear
            </button>
            <button type="button" className="btn-icon" onClick={onClose}>
              <X size={18} />
            </button>
          </div>
        </div>

        <div className="modal-body">
          {logs.length === 0 ? (
            <div className="empty-box">No actions logged yet.</div>
          ) : (
            <div className="logs-stack">
              {logs.map((item) => (
                <div key={item.id} className="log-item">
                  <div className="log-top">
                    <code>{item.type}</code>
                    <span className={`phase-pill phase-${item.phase}`}>{item.phase}</span>
                  </div>
                  <div className="log-sub">
                    <span>{item.detail}</span>
                    <span>{item.time}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
