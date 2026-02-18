export default function BehavioralIndicator({ trust, confidence, risk }) {
  return (
    <div style={{ background: "#111", color: "#fff", padding: 10 }}>
      Trust Score: {trust}% | Confidence: {confidence}% | Risk: {risk}
      <span title="Trust score increased because documents matched and no inconsistencies found.">
        ℹ
      </span>
    </div>
  )
}
