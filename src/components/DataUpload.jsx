import React, { useState } from 'react'
import { Upload, FileText, Loader2 } from 'lucide-react'
import { Button } from './ui/button'
import { Card, CardHeader, CardTitle, CardContent } from './ui/card'
import { useApp } from '../contexts/AppContext'

const DataUpload = () => {
  const [dragActive, setDragActive] = useState(false)
  const { uploadDataset, isAnalyzing } = useApp()

  const handleDrag = (e) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true)
    } else if (e.type === "dragleave") {
      setDragActive(false)
    }
  }

  const handleDrop = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileUpload(e.dataTransfer.files[0])
    }
  }

  const handleFileUpload = async (file) => {
    if (file.type !== 'text/csv' && !file.name.endsWith('.csv')) {
      alert('Please upload a CSV file')
      return
    }

    try {
      await uploadDataset(file)
      alert('Dataset uploaded and processed successfully!')
    } catch (error) {
      console.error('Upload failed:', error)
      alert('Upload failed. Please try again.')
    }
  }

  const handleInputChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      handleFileUpload(e.target.files[0])
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Upload className="h-5 w-5" />
          Upload Dataset
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div
          className={`relative border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
            dragActive 
              ? 'border-primary bg-primary/5' 
              : 'border-border hover:border-primary/50'
          }`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
        >
          <input
            type="file"
            accept=".csv"
            onChange={handleInputChange}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            disabled={isAnalyzing}
          />
          
          <div className="flex flex-col items-center gap-4">
            {isAnalyzing ? (
              <>
                <Loader2 className="h-12 w-12 text-primary animate-spin" />
                <div>
                  <h3 className="text-lg font-medium">Processing Dataset</h3>
                  <p className="text-muted-foreground">AI is analyzing your data...</p>
                </div>
              </>
            ) : (
              <>
                <FileText className="h-12 w-12 text-muted-foreground" />
                <div>
                  <h3 className="text-lg font-medium">Drop CSV file here</h3>
                  <p className="text-muted-foreground">or click to browse</p>
                </div>
                <Button variant="outline" size="sm">
                  Select File
                </Button>
              </>
            )}
          </div>
        </div>
        
        <div className="mt-4 text-sm text-muted-foreground">
          <p>Supported format: CSV files up to 10MB</p>
          <p>Include columns like: customer_id, revenue, industry, company_size</p>
        </div>
      </CardContent>
    </Card>
  )
}

export default DataUpload