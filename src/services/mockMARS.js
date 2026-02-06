/**
 * Simulated MARS (emergency responder system) logic.
 * State machine: IDLE → PENDING → RECEIVED → DISPATCHED → CLOSED
 */

export const EMERGENCY_STATES = {
  IDLE: 'IDLE',
  PENDING: 'PENDING',
  RECEIVED: 'RECEIVED',
  DISPATCHED: 'DISPATCHED',
  CLOSED: 'CLOSED',
};

const TRANSITION_DELAYS = {
  PENDING: 3000,   // → RECEIVED
  RECEIVED: 10000, // → DISPATCHED
  DISPATCHED: 30000, // → CLOSED
};

export function createEmergencyRequest(emergencyType, userKycSnapshot) {
  return {
    request_id: crypto.randomUUID(),
    emergency_type: emergencyType,
    user_kyc_snapshot: userKycSnapshot,
    demo_location: 'Demo Location (Simulated)',
    timestamp: new Date().toISOString(),
    status: EMERGENCY_STATES.PENDING,
    timeline: [{ status: EMERGENCY_STATES.PENDING, at: new Date().toISOString() }],
  };
}

export function runMARS(state, onTransition) {
  if (state.status === EMERGENCY_STATES.CLOSED) return () => {};

  const delay = TRANSITION_DELAYS[state.status];
  if (!delay) return () => {};

  const timeout = setTimeout(() => {
    const next = getNextState(state.status);
    if (next) {
      onTransition({
        ...state,
        status: next,
        timeline: [
          ...state.timeline,
          { status: next, at: new Date().toISOString() },
        ],
      });
    }
  }, delay);

  return () => clearTimeout(timeout);
}

function getNextState(current) {
  const order = [EMERGENCY_STATES.PENDING, EMERGENCY_STATES.RECEIVED, EMERGENCY_STATES.DISPATCHED, EMERGENCY_STATES.CLOSED];
  const i = order.indexOf(current);
  return order[i + 1] || null;
}
