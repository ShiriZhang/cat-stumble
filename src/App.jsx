import { useState } from 'react';
import './App.css';

const API_KEY = 'live_IQQtvuZ7bNrSi165Urk7Tp6pmdbAbAeaVhwctvnrsrajuNYXN287EgTVuMW7lYTC';

function App() {
  const [catData, setCatData] = useState(null);

  const fetchCat = async () => {
    const url = 'https://api.thecatapi.com/v1/images/search?has_breeds=1&limit=1';

    try {
      const response = await fetch(url, { headers: { 'x-api-key': API_KEY }, });
      const data = await response.json();
      setCatData(data[0]);
    } catch (error) {
      console.error('Error fetching cat data:', error);
    }
  };

  return (
    <div className="app">
      <h1>🐱 CatStumble</h1>
      <p>Discover random cat breeds!</p>
      <button onClick={fetchCat}>🔀 Discover!</button>
      {catData && catData.breeds && catData.breeds.length > 0 && (
        <div className="cat-card">
          <img src={catData.url} alt={catData.breeds[0].name} className="cat-image" />
          <h2>{catData.breeds[0].name}</h2>
          <p><strong>Origin:</strong>{catData.breeds[0].origin}</p>
          <p><strong>Temperament:</strong> {catData.breeds[0].temperament}</p>
          <p><strong>Life Span:</strong> {catData.breeds[0].life_span} years</p>
        </div>
      )}
    </div>
  );
}

export default App;