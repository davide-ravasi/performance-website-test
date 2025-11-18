import { useState } from 'react'

// Large placeholder images - intentionally unoptimized
const IMAGES = [
  'https://loremflickr.com/1200/800?random=1',
  'https://loremflickr.com/1200/800?random=2',
  'https://loremflickr.com/1200/800?random=3',
  'https://loremflickr.com/1200/800?random=4',
  'https://loremflickr.com/1200/800?random=5',
  'https://loremflickr.com/1200/800?random=6',
  'https://loremflickr.com/1200/800?random=7',
  'https://loremflickr.com/1200/800?random=8',
  'https://loremflickr.com/1200/800?random=9',
  'https://loremflickr.com/1200/800?random=10',
]

function ImageGallery() {
  const [selectedImage, setSelectedImage] = useState(0)

  return (
    <div className="image-gallery">
      <div className="gallery-main">
        {/* Intentionally missing width/height attributes - causes CLS */}
        <img 
          src={IMAGES[selectedImage]} 
          alt={`Gallery image ${selectedImage + 1}`}
          className="gallery-hero"
        />
      </div>
      <div className="gallery-thumbnails">
        {IMAGES.map((img, index) => (
          <img
            key={index}
            src={img}
            alt={`Thumbnail ${index + 1}`}
            className={`thumbnail ${selectedImage === index ? 'active' : ''}`}
            onClick={() => setSelectedImage(index)}
            // Missing dimensions - causes layout shift
          />
        ))}
      </div>
      <p className="warning-text workshop-hint">
        ⚠️ Images are not optimized: no dimensions, no lazy loading, no modern formats.
        This causes slow LCP and CLS issues.
      </p>
    </div>
  )
}

export default ImageGallery

