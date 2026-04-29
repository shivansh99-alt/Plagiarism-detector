import { useState } from 'react'
import axios from 'axios'
import FileUploader from './components/FileUploader'
import ResultCard from './components/ResultCard'

function App() {
  const [files, setFiles]     = useState([])
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError]     = useState('')

  async function handleCompare() {
    if (files.length < 2) {
      setError('Please upload at least 2 files to compare.')
      return
    }
    
    setError('')
    setLoading(true)
    setResults([])

    // build FormData to send files to Flask
    const formData = new FormData()
    files.forEach(f => formData.append('files', f))

    try {
      const response = await axios.post(
        'http://localhost:5000/compare',
        formData
      )
      setResults(response.data)
    } catch (err) {
      setError('Something went wrong. Is the backend running?')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{
      maxWidth: '720px',
      margin: '0 auto',
      padding: '40px 20px',
      fontFamily: 'sans-serif'
    }}>

      {/* Header */}
      <h1 style={{ textAlign: 'center', fontSize: '28px', marginBottom: '6px' }}>
        🔍 Code Plagiarism Detector
      </h1>
      <p style={{ textAlign: 'center', color: '#888', marginBottom: '32px' }}>
        Upload student code files and detect similarity instantly
      </p>

      {/* Upload Area */}
      <FileUploader onFilesSelected={setFiles} />

      {/* Compare Button */}
      <button
        onClick={handleCompare}
        disabled={loading}
        style={{
          display: 'block',
          width: '100%',
          marginTop: '20px',
          padding: '14px',
          background: loading ? '#999' : '#4f46e5',
          color: '#fff',
          border: 'none',
          borderRadius: '10px',
          fontSize: '16px',
          fontWeight: 600,
          cursor: loading ? 'not-allowed' : 'pointer'
        }}
      >
        {loading ? 'Comparing...' : 'Compare Files'}
      </button>

      {/* Error */}
      {error && (
        <p style={{ color: 'red', marginTop: '12px', textAlign: 'center' }}>
          ⚠️ {error}
        </p>
      )}

      {/* Results */}
      {results.length > 0 && (
        <div style={{ marginTop: '32px' }}>
          <h2 style={{ fontSize: '18px', marginBottom: '16px' }}>
            Results — {results.length} pair(s) compared
          </h2>
          {results.map((r, i) => (
            <ResultCard key={i} result={r} />
          ))}
        </div>
      )}

    </div>
  )
}

export default App