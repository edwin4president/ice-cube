/**
 * PRD v2: Dashboard - emergency history, profile status, KYC reminder.
 * KYC completion optional; "Complete KYC" button when incomplete.
 */
import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useKYC } from '../contexts/KYCContext';
import ICELogo from '../components/ICELogo';
import EmergencyButton from '../components/EmergencyButton';
import EmergencyStatusCard from '../components/EmergencyStatusCard';
import { EMERGENCY_STATES, createEmergencyRequest, runMARS } from '../services/mockMARS';
import { getIncidents, addIncident, updateIncident } from '../services/incidentStorage';
import './Home.css';

const EMERGENCY_TYPES = [
  { id: 'police', label: 'Police', icon: '🚔' },
  { id: 'fire', label: 'Fire', icon: '🚒' },
  { id: 'medical', label: 'Medical', icon: '🚑' },
  { id: 'general', label: 'General Distress', icon: '🆘' },
];

export default function Home() {
  const { user, logout } = useAuth();
  const { kyc, isComplete } = useKYC();
  const [selectedType, setSelectedType] = useState('police');
  const [emergencyRequest, setEmergencyRequest] = useState(null);
  const [incidents, setIncidents] = useState([]);
  const [showConfirmation, setShowConfirmation] = useState(false);

  const userId = user?.username;

  useEffect(() => {
    setIncidents(getIncidents(userId));
  }, [userId]);

  const handleTrigger = useCallback(() => {
    const snapshot = { ...kyc };
    const request = createEmergencyRequest(selectedType, snapshot);
    setEmergencyRequest(request);
    setIncidents(addIncident(userId, request));
    setShowConfirmation(true);
    setTimeout(() => setShowConfirmation(false), 4000);
  }, [kyc, selectedType, userId]);

  useEffect(() => {
    if (!emergencyRequest || emergencyRequest.status === EMERGENCY_STATES.CLOSED) return;
    const cleanup = runMARS(emergencyRequest, (updated) => {
      setEmergencyRequest(updated);
      updateIncident(userId, updated.request_id, { status: updated.status });
      setIncidents(getIncidents(userId));
    });
    return cleanup;
  }, [emergencyRequest?.status, emergencyRequest?.request_id, userId]);

  const isEmergencyActive = emergencyRequest && emergencyRequest.status !== EMERGENCY_STATES.CLOSED;

  return (
    <div className="home-page">
      <header className="home-header">
        <div className="home-header-brand">
          <ICELogo size={40} />
          <div>
            <h1 className="ice-logo-text">I.C.E</h1>
            <p className="auth-subtitle">In Case of Emergency</p>
          </div>
        </div>
        <div className="header-actions">
          <span className="user-name">{user?.username}</span>
          <button type="button" className="btn-logout" onClick={logout}>Log out</button>
        </div>
      </header>

      {showConfirmation && (
        <div className="confirmation-toast" role="alert">
          Emergency reported successfully. Help is on the way.
        </div>
      )}

      {/* PRD v2: Profile status & KYC reminder */}
      {isComplete() ? (
        <div className="profile-status complete">
          Profile complete
        </div>
      ) : (
        <div className="kyc-reminder">
          <p>Complete your profile for faster emergency response.</p>
          <Link to="/kyc" className="btn-kyc-complete">Complete KYC</Link>
        </div>
      )}

      <p className="disclaimer">
        This is a demonstration environment. No real emergency services are contacted.
      </p>

      <section className="emergency-type-selector">
        <h2>Emergency type</h2>
        <div className="type-grid">
          {EMERGENCY_TYPES.map((t) => (
            <button
              key={t.id}
              type="button"
              className={`type-option ${selectedType === t.id ? 'selected' : ''}`}
              onClick={() => !isEmergencyActive && setSelectedType(t.id)}
              disabled={isEmergencyActive}
            >
              <span className="type-icon">{t.icon}</span>
              <span className="type-label">{t.label}</span>
            </button>
          ))}
        </div>
      </section>

      <section className="emergency-trigger-section">
        <EmergencyButton
          emergencyType={selectedType}
          disabled={isEmergencyActive}
          onTrigger={handleTrigger}
        />
      </section>

      {emergencyRequest && (
        <EmergencyStatusCard request={emergencyRequest} />
      )}

      {/* PRD v2: Emergency history */}
      <section className="emergency-history">
        <h2>Emergency history</h2>
        {incidents.length === 0 ? (
          <p className="history-empty">No emergencies reported yet.</p>
        ) : (
          <ul className="history-list">
            {incidents.slice(0, 10).map((inc, i) => (
              <li key={inc.request_id || i} className="history-item">
                <span className="history-type">{inc.emergency_type || 'Emergency'}</span>
                <span className="history-status" data-status={inc.status}>{inc.status}</span>
                <span className="history-time">{new Date(inc.timestamp).toLocaleString()}</span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
