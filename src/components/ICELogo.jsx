export default function ICELogo({ size = 64 }) {
  return (
    <div className="ice-logo-circle" style={{ width: size, height: size }}>
      <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="32" cy="32" r="32" fill="#E8C547" />
        <path
          d="M22 26 L32 40 L42 26 L36 26 L32 34 L28 26 Z"
          fill="#1a1a1a"
        />
      </svg>
    </div>
  );
}
