import { motion } from 'framer-motion'

export default function UI({ year, setYear }) {
  const startYear = 2025
  const currentYear = startYear + year
  
  // Simulation Data
  const subsidenceRate = 2 // cm/year
  const seaLevelRiseRate = 1.5 // cm/year (accelerating)
  
  const totalSubsidence = (year * subsidenceRate).toFixed(1)
  const totalSeaRise = (year * seaLevelRiseRate).toFixed(1)
  const floodRisk = Math.min(100, (year * 5) + 10).toFixed(0) // Mock risk percentage

  return (
    <div style={{
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      pointerEvents: 'none',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      padding: '2rem',
      boxSizing: 'border-box',
      color: 'white'
    }}>
      {/* Header */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <h1 style={{ margin: 0, fontSize: '3rem', fontWeight: 800, background: 'linear-gradient(to right, #4facfe 0%, #00f2fe 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          BANGKOK 2045
        </h1>
        <p style={{ margin: '0.5rem 0 0', opacity: 0.7, fontSize: '1.2rem', maxWidth: '500px' }}>
          Visualizing the impact of land subsidence and rising sea levels over the next 20 years.
        </p>
      </motion.div>

      {/* Stats Panel */}
      <div style={{
        position: 'absolute',
        top: '2rem',
        right: '2rem',
        background: 'rgba(0,0,0,0.6)',
        backdropFilter: 'blur(10px)',
        padding: '1.5rem',
        borderRadius: '16px',
        border: '1px solid rgba(255,255,255,0.1)',
        width: '300px'
      }}>
        <StatRow label="Year" value={currentYear} />
        <StatRow label="Est. Subsidence" value={`${totalSubsidence} cm`} color="#ff6b6b" />
        <StatRow label="Sea Level Rise" value={`+${totalSeaRise} cm`} color="#4ecdc4" />
        <div style={{ marginTop: '1rem', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '1rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
            <span style={{ opacity: 0.7 }}>Flood Risk</span>
            <span style={{ fontWeight: 'bold', color: floodRisk > 70 ? '#ff4757' : '#ffa502' }}>{floodRisk}%</span>
          </div>
          <div style={{ width: '100%', height: '6px', background: 'rgba(255,255,255,0.1)', borderRadius: '3px', overflow: 'hidden' }}>
            <div style={{ width: `${floodRisk}%`, height: '100%', background: floodRisk > 70 ? '#ff4757' : '#ffa502', transition: 'width 0.3s ease' }} />
          </div>
        </div>
      </div>

      {/* Footer / Controls */}
      <div style={{ pointerEvents: 'auto', width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <div style={{ 
          width: '100%', 
          maxWidth: '800px', 
          background: 'rgba(0,0,0,0.6)', 
          backdropFilter: 'blur(10px)',
          padding: '2rem',
          borderRadius: '24px',
          border: '1px solid rgba(255,255,255,0.1)'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', fontWeight: 600 }}>
            <span>2025</span>
            <span style={{ color: '#4facfe' }}>{currentYear}</span>
            <span>2045</span>
          </div>
          <input 
            type="range" 
            min="0" 
            max="20" 
            step="0.1" 
            value={year} 
            onChange={(e) => setYear(parseFloat(e.target.value))}
            style={{
              width: '100%',
              cursor: 'pointer',
              accentColor: '#4facfe',
              height: '6px',
              borderRadius: '3px'
            }}
          />
          <p style={{ textAlign: 'center', margin: '1rem 0 0', opacity: 0.5, fontSize: '0.9rem' }}>
            Drag to simulate timeline
          </p>
        </div>
      </div>
    </div>
  )
}

function StatRow({ label, value, color = 'white' }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.8rem' }}>
      <span style={{ opacity: 0.7 }}>{label}</span>
      <span style={{ fontWeight: 'bold', color, fontFamily: 'monospace', fontSize: '1.rem' }}>{value}</span>
    </div>
  )
}
