import React, { useState } from "react";
import "./App.css";

function App() {
  const [images, setImages] = useState([]);
  const [layoutStyle, setLayoutStyle] = useState('grid');

  const handleFileSelect = (event) => {
    const files = event.target.files;
    const newImages = [];
    
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      if (file.type.startsWith('image/')) {
        const imageUrl = URL.createObjectURL(file);
        newImages.push(imageUrl);
      }
    }
    
    setImages([...images, ...newImages]);
  };

  const getLayoutClass = () => {
    return `gallery-${layoutStyle}`;
  };

  return (
    <div className="App">
      <h1>Gallery – Grid Layout</h1>
      
      <div className="file-selector">
        <label htmlFor="file-upload" className="upload-btn">
          Select Photos from Gallery/File Explorer
        </label>
        <input
          id="file-upload"
          type="file"
          multiple
          accept="image/*"
          onChange={handleFileSelect}
          style={{ display: 'none' }}
        />
      </div>

      {images.length > 0 && (
        <div className="layout-controls">
          <h3>Gallery Layouts:</h3>
          <div className="layout-buttons">
            <button 
              className={layoutStyle === 'grid' ? 'active' : ''}
              onClick={() => setLayoutStyle('grid')}
            >
              Classic Grid
            </button>
            <button 
              className={layoutStyle === 'minimalist' ? 'active' : ''}
              onClick={() => setLayoutStyle('minimalist')}
            >
              Minimalist
            </button>
            <button 
              className={layoutStyle === 'axis' ? 'active' : ''}
              onClick={() => setLayoutStyle('axis')}
            >
              Axis Layout
            </button>
            <button 
              className={layoutStyle === 'eclectic' ? 'active' : ''}
              onClick={() => setLayoutStyle('eclectic')}
            >
              Eclectic
            </button>
            <button 
              className={layoutStyle === 'masonry' ? 'active' : ''}
              onClick={() => setLayoutStyle('masonry')}
            >
              Masonry
            </button>
            <button 
              className={layoutStyle === 'scattered' ? 'active' : ''}
              onClick={() => setLayoutStyle('scattered')}
            >
              Scattered
            </button>
          </div>
        </div>
      )}

      {images.length === 0 ? (
        <div className="empty-gallery">
          <p>No photos selected yet. Click the button above to select photos.</p>
        </div>
      ) : (
        <div className={`gallery ${getLayoutClass()}`}>
          {images.map((src, index) => (
            <div key={index} className="gallery-item">
              <img src={src} alt={`Gallery ${index}`} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;
