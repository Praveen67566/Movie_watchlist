import { useState } from "react";
import api from "../utills/api"; // backend
import axios from "axios";

function Search() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);

  const searchMovies = async (e) => {
    e.preventDefault();
    if (!query) return;

    // Example using TMDB (replace with your API key)
     try {
      const res = await axios.get(
        `https://moviesapi.cyclic.app/movie/search/${query}`
      );
      setResults(res.data.results || []); // API returns {results: [...]}
    } catch (err) {
      console.error("Search error:", err);
    }
  };

  const addToWatchlist = async (item) => {
    await api.post("/watchlist/add", {
      title: item.title || item.name,
      poster: `https://image.tmdb.org/t/p/w200${item.poster_path}`,
      status: "watching",
    });
    alert("Added to watchlist!");
  };

  return (
    <div className="max-w-4xl mx-auto mt-6">
      <h2 className="text-2xl font-bold mb-4">🔍 Search Movies/Anime</h2>

      <form onSubmit={searchMovies} className="flex gap-2 mb-6">
        <input
          type="text"
          placeholder="Search title..."
          className="border px-3 py-2 flex-1 rounded"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button className="bg-blue-600 text-white px-4 rounded">Search</button>
      </form>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {results.map((item) => (
          <div key={item.id} className="bg-white shadow rounded p-2">
            <img
              src={
                item.poster_path
                  ? `https://image.tmdb.org/t/p/w200${item.poster_path}`
                  : "https://via.placeholder.com/200x300?text=No+Image"
              }
              alt={item.title || item.name}
              className="w-full rounded"
            />
            <h3 className="font-semibold mt-2">
              {item.title || item.name}
            </h3>
            <button
              onClick={() => addToWatchlist(item)}
              className="bg-green-600 text-white px-3 py-1 rounded mt-2 text-sm"
            >
              ➕ Add
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Search;
