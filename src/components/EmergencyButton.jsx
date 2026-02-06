/**
 * PRD v2: Click-and-hold to activate (prevents accidental triggers).
 * User must press and hold for HOLD_DURATION_MS before emergency is reported.
 */
import { useState, useRef, useCallback } from 'react';
import './EmergencyButton.css';

const HOLD_DURATION_MS = 2500;

export default function EmergencyButton({ emergencyType, disabled, onTrigger }) {
  const [phase, setPhase] = useState('idle'); // idle | holding | loading
  const [holdProgress, setHoldProgress] = useState(0);
  const holdTimer = useRef(null);
  const progressInterval = useRef(null);

  const reset = useCallback(() => {
    setPhase('idle');
    setHoldProgress(0);
    if (holdTimer.current) clearTimeout(holdTimer.current);
    if (progressInterval.current) clearInterval(progressInterval.current);
  }, []);

  const handlePointerDown = (e) => {
    if (disabled) return;
    e.preventDefault();
    setPhase('holding');
    setHoldProgress(0);
    const start = Date.now();
    progressInterval.current = setInterval(() => {
      const elapsed = Date.now() - start;
      const pct = Math.min(100, (elapsed / HOLD_DURATION_MS) * 100);
      setHoldProgress(pct);
      if (pct >= 100 && progressInterval.current) {
        clearInterval(progressInterval.current);
      }
    }, 50);
    holdTimer.current = setTimeout(() => {
      if (progressInterval.current) clearInterval(progressInterval.current);
      setPhase('loading');
      setHoldProgress(100);
      onTrigger();
    }, HOLD_DURATION_MS);
  };

  const handlePointerUp = () => {
    if (phase === 'holding') {
      reset();
    }
  };

  const handlePointerLeave = () => {
    if (phase === 'holding') {
      reset();
    }
  };

  const typeLabels = {
    police: 'Police',
    fire: 'Fire',
    medical: 'Medical',
    general: 'General Distress',
  };

  return (
    <div className="emergency-button-container">
      <div
        className={`emergency-button ${phase} ${disabled ? 'disabled' : ''}`}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerLeave}
        onPointerCancel={handlePointerUp}
        style={{ touchAction: 'none' }}
      >
        {phase === 'loading' && <span className="spinner" />}
        {phase !== 'loading' && (
          <>
            <span className="emergency-icon">🆘</span>
            <span className="emergency-label">{typeLabels[emergencyType] || emergencyType}</span>
            {phase === 'holding' && (
              <span className="hold-indicator" style={{ width: `${holdProgress}%` }} />
            )}
          </>
        )}
      </div>
      {phase === 'holding' && (
        <p className="hold-hint">Keep holding to report emergency</p>
      )}
    </div>
  );
}
