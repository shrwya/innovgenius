export default function ReviewPage({ data }) {
  return (
    <div>
      <h2>Review & Confirmation</h2>
      <p>Name: John Doe</p>
      <p>Trust Score: {data?.trustScore}</p>
      <p>Confidence: {data?.confidence}</p>
      <p>Status: {data?.risk}</p>
    </div>
  )
}
