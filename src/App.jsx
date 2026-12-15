import { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.css';
import './App.css';

const initialPhotos = [
  { id: 0, alt: 'Mak', filename: 'obraz1.jpg', category: 1, downloads: 35 },
  { id: 1, alt: 'Bukiet', filename: 'obraz2.jpg', category: 1, downloads: 43 },
  { id: 2, alt: 'Dalmatyńczyk', filename: 'obraz3.jpg', category: 2, downloads: 2 },
  { id: 3, alt: 'Świnka morska', filename: 'obraz4.jpg', category: 2, downloads: 53 },
  { id: 4, alt: 'Rotwailer', filename: 'obraz5.jpg', category: 2, downloads: 43 },
  { id: 5, alt: 'Audi', filename: 'obraz6.jpg', category: 3, downloads: 11 },
  { id: 6, alt: 'kotki', filename: 'obraz7.jpg', category: 2, downloads: 22 },
  { id: 7, alt: 'Róża', filename: 'obraz8.jpg', category: 1, downloads: 33 },
  { id: 8, alt: 'Świnka morska', filename: 'obraz9.jpg', category: 2, downloads: 123 },
  { id: 9, alt: 'Foksterier', filename: 'obraz10.jpg', category: 2, downloads: 22 },
  { id: 10, alt: 'Szczeniak', filename: 'obraz11.jpg', category: 2, downloads: 12 },
  { id: 11, alt: 'Garbus', filename: 'obraz12.jpg', category: 3, downloads: 321 },
];

const categories = [
  { id: 1, label: 'Kwiaty' },
  { id: 2, label: 'Zwierzęta' },
  { id: 3, label: 'Samochody' },
];

function App() {
  const [photos, setPhotos] = useState(initialPhotos);
  const [visibleCategories, setVisibleCategories] = useState({ 1: true, 2: true, 3: true });

  function toggleCategory(categoryId) {
    setVisibleCategories((current) => ({
      ...current,
      [categoryId]: !current[categoryId],
    }));
  }

  function downloadPhoto(photoId) {
    setPhotos((currentPhotos) =>
      currentPhotos.map((photo) =>
        photo.id === photoId ? { ...photo, downloads: photo.downloads + 1 } : photo
      )
    );
  }

  return (
    <div className="container-fluid">
      <h1>Kategorie zdjęć</h1>

      {categories.map((category) => (
        <div className="form-check form-switch form-check-inline" key={category.id}>
          <input
            className="form-check-input"
            type="checkbox"
            id={'category' + category.id}
            checked={visibleCategories[category.id]}
            onChange={() => toggleCategory(category.id)}
          />
          <label className="form-check-label" htmlFor={'category' + category.id}>
            {category.label}
          </label>
        </div>
      ))}

      <div className="gallery">
        {photos.map((photo) =>
          visibleCategories[photo.category] ? (
            <div className="photo-block" key={photo.id}>
              <img src={'/assets/' + photo.filename} alt={photo.alt} />
              <h4>Pobrań: {photo.downloads}</h4>
              <button
                type="button"
                className="btn btn-success"
                onClick={() => downloadPhoto(photo.id)}
              >
                Pobierz
              </button>
            </div>
          ) : null
        )}
      </div>
    </div>
  );
}

export default App;
