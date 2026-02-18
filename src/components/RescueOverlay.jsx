export default function RescueOverlay({ visible, onClose }) {
  if (!visible) return null

  return (
    <div className="overlay">
      <div className="modal">
        <h3>🟡 Looks like you're facing difficulty.</h3>
        <p>Would you like step-by-step help?</p>

        <button>Guide me</button>
        <button>Call support</button>
        <button onClick={onClose}>Continue myself</button>
      </div>
    </div>
  )
}
