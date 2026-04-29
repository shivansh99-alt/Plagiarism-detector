function ResultCard({ result }) {
  const colors = {
    HIGH:   { bg: '#fff0f0', border: '#ff4d4d', text: '#cc0000' },
    MEDIUM: { bg: '#fff8e6', border: '#ffaa00', text: '#996600' },
    LOW:    { bg: '#f0fff4', border: '#52c41a', text: '#237804' },
  }
  const style = colors[result.level]

  return (
    <div style={{
      background: style.bg,
      border: `1px solid ${style.border}`,
      borderRadius: '10px',
      padding: '16px 20px',
      marginBottom: '12px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    }}>
      <div>
        <p style={{ margin: 0, fontWeight: 600, fontSize: '15px' }}>
          📄 {result.file1}
        </p>
        <p style={{ margin: '4px 0 0', color: '#555', fontSize: '13px' }}>
          compared with &nbsp;<strong>{result.file2}</strong>
        </p>
      </div>
      <div style={{ textAlign: 'right' }}>
        <p style={{ margin: 0, fontSize: '28px', fontWeight: 700, color: style.text }}>
          {result.similarity}%
        </p>
        <span style={{
          background: style.border,
          color: '#fff',
          borderRadius: '4px',
          padding: '2px 8px',
          fontSize: '11px',
          fontWeight: 600
        }}>
          {result.level} RISK
        </span>
      </div>
    </div>
  )
}

export default ResultCard