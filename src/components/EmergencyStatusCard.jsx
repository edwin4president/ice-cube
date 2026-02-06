import { EMERGENCY_STATES } from '../services/mockMARS';
import './EmergencyStatusCard.css';

const STATUS_LABELS = {
  [EMERGENCY_STATES.PENDING]: 'Pending',
  [EMERGENCY_STATES.RECEIVED]: 'Received',
  [EMERGENCY_STATES.DISPATCHED]: 'Dispatched',
  [EMERGENCY_STATES.CLOSED]: 'Closed',
};

const STATUS_ICONS = {
  [EMERGENCY_STATES.PENDING]: '⏳',
  [EMERGENCY_STATES.RECEIVED]: '✓',
  [EMERGENCY_STATES.DISPATCHED]: '🚁',
  [EMERGENCY_STATES.CLOSED]: '✓',
};

export default function EmergencyStatusCard({ request }) {
  if (!request) return null;

  const { status, timeline, emergency_type, timestamp } = request;

  return (
    <div className="emergency-status-card">
      <h3>Emergency status</h3>
      <div className="status-badge" data-status={status}>
        <span className="status-icon">{STATUS_ICONS[status]}</span>
        <span className="status-label">{STATUS_LABELS[status]}</span>
      </div>
      <p className="emergency-meta">
        {emergency_type} · {new Date(timestamp).toLocaleString()}
      </p>
      <div className="timeline">
        {timeline.map((entry, i) => (
          <div key={i} className="timeline-item" data-status={entry.status}>
            <span className="timeline-icon">{STATUS_ICONS[entry.status]}</span>
            <span className="timeline-label">{STATUS_LABELS[entry.status]}</span>
            <span className="timeline-time">{new Date(entry.at).toLocaleTimeString()}</span>
          </div>
        ))}
      </div>
      {status === EMERGENCY_STATES.CLOSED && (
        <p className="closure-message">Emergency closed. This was a demonstration.</p>
      )}
    </div>
  );
}
