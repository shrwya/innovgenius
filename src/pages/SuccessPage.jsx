export default function SuccessPage({ approved }) {
  return (
    <div>
      {approved ? (
        <h2>🎉 Your account is approved</h2>
      ) : (
        <h2>Under review (est. 24 hrs)</h2>
      )}
    </div>
  )
}
