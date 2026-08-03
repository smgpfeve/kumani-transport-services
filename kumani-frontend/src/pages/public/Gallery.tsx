import { useState } from 'react';
import { Link } from 'react-router-dom';
import GalleryStyles from './Gallery.css';

export default function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = ['all', 'trucks', 'staff', 'equipment', 'residential', 'commercial', 'completed'];

  const galleryItems = [
    { id: 1, category: 'trucks', title: 'Septic Truck', src: '/assets/truck1.jpg', alt: 'Kumani septic waste removal truck' },
    { id: 2, category: 'staff', title: 'Team at Work', src: '/assets/staff1.jpg', alt: 'Kumani staff performing septic service' },
    { id: 3, category: 'equipment', title: 'Pumping Equipment', src: '/assets/equipment1.jpg', alt: 'Professional septic pumping equipment' },
    { id: 4, category: 'residential', title: 'Residential Service', src: '/assets/residential1.jpg', alt: 'Residential septic waste removal job' },
    { id: 5, category: 'commercial', title: 'Commercial Service', src: '/assets/commercial1.jpg', alt: 'Commercial septic waste removal job' },
    { id: 6, category: 'completed', title: 'Completed Work', src: '/assets/completed1.jpg', alt: 'Completed septic service work' },
  ];

  const filteredItems = selectedCategory === 'all' ? galleryItems : galleryItems.filter(item => item.category === selectedCategory);

  return (
    <div className="gallery-page">
      <GalleryStyles />
      <div className="container">
        <header className="page-header">
          <h1>Gallery</h1>
          <p className="page-description">
            A selection of our work and team photos.
          </p>
        </header>

        <div className="gallery-filters">
          {categories.map(cat => (
            <button
              key={cat}
              className={`filter-btn ${selectedCategory === cat ? 'active' : ''}`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </button>
          ))}
        </div>

        <div className="gallery-grid">
          {filteredItems.map(item => (
            <div key={item.id} className="gallery-item">
              <div className="gallery-placeholder">
                <span>{item.title}</span>
                <p>{item.alt}</p>
              </div>
              <p className="gallery-caption">{item.title}</p>
            </div>
          ))}
        </div>

        <div className="back-link">
          <Link to="/">← Back to Home</Link>
        </div>
      </div>
    </div>
  );
}