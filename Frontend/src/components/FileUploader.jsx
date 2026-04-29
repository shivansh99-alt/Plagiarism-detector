import { useState } from 'react'

function FileUploader({ onFilesSelected }) {
  const [dragging, setDragging] = useState(false)
  const [fileNames, setFileNames] = useState([])

  function handleFiles(files) {
    const arr = Array.from(files)
    setFileNames(arr.map(f => f.name))
    onFilesSelected(arr)
  }

  return (
    <div
      onDragOver={(e) => { e.preventDefault(); setDragging(true) }}
      onDragLeave={() => setDragging(false)}
      onDrop={(e) => {
        e.preventDefault()
        setDragging(false)
        handleFiles(e.dataTransfer.files)
      }}
      style={{
        border: `2px dashed ${dragging ? '#4f46e5' : '#ccc'}`,
        borderRadius: '12px',
        padding: '40px',
        textAlign: 'center',
        background: dragging ? '#f0f0ff' : '#fafafa',
        cursor: 'pointer',
        transition: 'all 0.2s'
      }}
    >
      <p style={{ fontSize: '16px', color: '#555', margin: 0 }}>
        📂 Drag & drop code files here
      </p>
      <p style={{ fontSize: '13px', color: '#999', margin: '8px 0' }}>or</p>
      <input
        type="file"
        multiple
        accept=".py,.js,.java,.c,.cpp,.txt"
        onChange={(e) => handleFiles(e.target.files)}
        style={{ fontSize: '14px' }}
      />
      {fileNames.length > 0 && (
        <div style={{ marginTop: '16px' }}>
          {fileNames.map((name, i) => (
            <span key={i} style={{
              display: 'inline-block',
              background: '#e8e8ff',
              borderRadius: '6px',
              padding: '4px 10px',
              margin: '4px',
              fontSize: '13px',
              color: '#333'
            }}>
              {name}
            </span>
          ))}
        </div>
      )}
    </div>
  )
}

export default FileUploader