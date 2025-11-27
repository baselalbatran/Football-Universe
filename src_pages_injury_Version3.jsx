import injuries from '../data/injuries.json'

export default function Injury() {
  return (
    <main className="max-w-3xl mx-auto p-6">
      <h1 className="text-4xl font-bold mb-4">Injury Prevention & Recovery</h1>
      <p className="mb-8">Guides for common football injuries, rehab plans, and prevention tips.</p>
      <div className="space-y-6">
        {injuries.map(injury => (
          <div key={injury.name} className="bg-gray-800 p-5 rounded-xl shadow">
            <h3 className="text-2xl font-semibold mb-1">{injury.name}</h3>
            <p><b>Symptoms:</b> {injury.symptoms.join(', ')}</p>
            <p><b>Treatment:</b> {injury.treatment.join('; ')}</p>
            <p><b>Prevention:</b> {injury.prevention.join('; ')}</p>
            <p><b>Recovery Time:</b> {injury.recovery_time}</p>
            <p>
              <a href={injury.video_guide} target="_blank" rel="noopener noreferrer" className="text-cyan-300 underline">Video Guide</a>
            </p>
          </div>
        ))}
      </div>
    </main>
  )
}