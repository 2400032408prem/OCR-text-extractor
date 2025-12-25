import React, { useState } from 'react';
import { Camera, Upload, FileText, Copy, Download, Loader } from 'lucide-react';
import Tesseract from 'tesseract.js';
import './App.css';

function App() {
  const [image, setImage] = useState(null);
  const [extractedText, setExtractedText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [progress, setProgress] = useState(0);

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (event) => {
      setImage(event.target.result);
      setError('');
      await performOCR(event.target.result);
    };
    reader.readAsDataURL(file);
  };

  const performOCR = async (imageData) => {
    setIsLoading(true);
    setExtractedText('');
    setProgress(0);
    
    try {
      const result = await Tesseract.recognize(
        imageData,
        'eng',
        {
          logger: (m) => {
            if (m.status === 'recognizing text') {
              setProgress(Math.round(m.progress * 100));
            }
          }
        }
      );
      
      setExtractedText(result.data.text);
      
      if (!result.data.text.trim()) {
        setError('No text detected in the image. Please try another image.');
      }
    } catch (err) {
      setError('Failed to extract text. Please try again with a clearer image.');
      console.error('OCR Error:', err);
    } finally {
      setIsLoading(false);
      setProgress(0);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(extractedText);
    alert('Text copied to clipboard!');
  };

  const downloadText = () => {
    const blob = new Blob([extractedText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'extracted-text.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="app">
      <div className="container">
        {/* Header */}
        <div className="header">
          <div className="header-content">
            <FileText className="header-icon" size={48} />
            <h1>OCR Text Extractor</h1>
          </div>
          <p className="subtitle">Upload an image to extract text using AI-powered OCR</p>
        </div>

        <div className="grid">
          {/* Upload Section */}
          <div className="card">
            <h2 className="card-title">
              <Upload size={20} />
              Upload Image
            </h2>
            
            <div className="upload-area">
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="file-input"
                id="imageUpload"
              />
              <label htmlFor="imageUpload" className="upload-label">
                <Camera size={64} className="upload-icon" />
                <p className="upload-text">Click to upload an image</p>
                <p className="upload-subtext">PNG, JPG, JPEG supported</p>
              </label>
            </div>

            {image && (
              <div className="preview-section">
                <h3 className="preview-title">Preview:</h3>
                <img
                  src={image}
                  alt="Uploaded"
                  className="preview-image"
                />
              </div>
            )}

            {error && (
              <div className="error-box">
                {error}
              </div>
            )}
          </div>

          {/* Results Section */}
          <div className="card">
            <h2 className="card-title">
              <FileText size={20} />
              Extracted Text
            </h2>

            {isLoading ? (
              <div className="loading-container">
                <Loader className="loading-spinner" size={48} />
                <p className="loading-text">Extracting text from image...</p>
                {progress > 0 && (
                  <div className="progress-container">
                    <div className="progress-bar">
                      <div 
                        className="progress-fill" 
                        style={{ width: `${progress}%` }}
                      ></div>
                    </div>
                    <p className="progress-text">{progress}%</p>
                  </div>
                )}
              </div>
            ) : extractedText ? (
              <>
                <div className="text-output">
                  <pre className="extracted-text">
                    {extractedText}
                  </pre>
                </div>
                
                <div className="button-group">
                  <button
                    onClick={copyToClipboard}
                    className="button button-primary"
                  >
                    <Copy size={16} />
                    Copy Text
                  </button>
                  <button
                    onClick={downloadText}
                    className="button button-success"
                  >
                    <Download size={16} />
                    Download
                  </button>
                </div>
              </>
            ) : (
              <div className="empty-state">
                <FileText size={64} />
                <p>Upload an image to see extracted text here</p>
              </div>
            )}
          </div>
        </div>

        {/* Info Section */}
        <div className="card info-card">
          <h3 className="info-title">How it works:</h3>
          <ul className="info-list">
            <li>
              <span className="list-number">1.</span>
              Upload an image containing text (documents, screenshots, signs, printed text)
            </li>
            <li>
              <span className="list-number">2.</span>
              Tesseract.js analyzes the image and extracts all visible text
            </li>
            <li>
              <span className="list-number">3.</span>
              Copy the text to your clipboard or download it as a text file
            </li>
          </ul>
          <div className="tip-box">
            <strong>💡 Tip:</strong> For best results, use clear, high-contrast images with printed text. 
            The OCR works entirely in your browser - no data is sent to any server!
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;