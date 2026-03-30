import { useState } from 'react';
import './App.css';

const API_KEY = 'live_IQQtvuZ7bNrSi165Urk7Tp6pmdbAbAeaVhwctvnrsrajuNYXN287EgTVuMW7lYTC';

function App() {
  const [catData, setCatData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [banList, setBanList] = useState([]);
  const [history, setHistory] = useState([]);

  const addToBanList = (attribute) => {
    if (!banList.includes(attribute)) {
      setBanList((prevList) => [...prevList, attribute]);
    }
  };

  const removeFromBanList = (attribute) => {
    setBanList((prevList) => prevList.filter((item) => item !== attribute));
  };

  const fetchCat = async () => {
    setIsLoading(true);
    const url = 'https://api.thecatapi.com/v1/images/search?has_breeds=1&limit=10';

    try {
      const response = await fetch(url, { headers: { 'x-api-key': API_KEY }, });
      const data = await response.json();

      const filteredData = data.filter((cat) => {
        if (!cat.breeds || cat.breeds.length === 0) return false;
        const breed = cat.breeds[0];
        return (!banList.includes(breed.name) && !banList.includes(breed.origin));
      });

      if (filteredData.length > 0) {
        const randomIndex = Math.floor(Math.random() * filteredData.length);
        const selectedCat = filteredData[randomIndex];

        setCatData(selectedCat);
        setHistory((prevHistory) => [selectedCat, ...prevHistory]);
      } else {
        console.log('All results filtered out, retrying...');
        setCatData(null);
        alert('All results matched your ban list! Try removing some bans.');
      }
    } catch (error) {
      console.error('Error fetching cat data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="page-layout">
      <div className="history-section">
        <h3>📜 History</h3>
        {history.length === 0 ? (
          <p className="empty-history">No discoveries yet. Click Discover to start!</p>
        ) : (
          <div className="history-list">
            {history.map((cat, index) => (
              <div key={`${cat.id}-${index}`} className="history-item">
                <img src={cat.url} alt={cat.breeds[0].name} className="history-image" />
                <p className="history-name">{cat.breeds[0].name}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="app">
        <h1>🐱 CatStumble</h1>
        <p>Discover random cat breeds!</p>
        <button
          className="discover-btn"
          onClick={fetchCat}
          disabled={isLoading}
        >
          {isLoading ? '⏳ Loading...' : '🔀 Discover!'}
        </button>

        {catData?.breeds?.[0] && (
          <div className="cat-card">
            <img
              src={catData.url}
              alt={catData.breeds[0].name}
              className="cat-image"
            />
            <h2
              onClick={() => addToBanList(catData.breeds[0].name)}
              className="clickable-attribute"
              title="Click to ban this breed"
            >
              {catData.breeds[0].name} 🚫
            </h2>
            <p>
              <strong>Origin: </strong>
              <span
                onClick={() => addToBanList(catData.breeds[0].origin)}
                className="clickable-attribute"
                title="Click to ban this origin"
              >
                {catData.breeds[0].origin} 🚫
              </span>
            </p>
            <p><strong>Temperament:</strong> {catData.breeds[0].temperament}</p>
            <p><strong>Life Span:</strong> {catData.breeds[0].life_span} years</p>
          </div>
        )}
      </div>

      <div className="ban-list-section">
        <h3>🚫 Ban List</h3>
        {banList.length === 0 ? (
          <p className="empty-ban">
            No bans yet. Click a breed name or origin to ban it!
          </p>
        ) : (
          <div className="ban-list">
            {banList.map((item, index) => (
              <button
                key={index}
                className="ban-item"
                onClick={() => removeFromBanList(item)}
              >
                {item} ✕
              </button>
            ))}
          </div>
        )}
      </div>


    </div>
  );
}

export default App;