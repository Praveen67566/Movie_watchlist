import { useEffect, useState } from "react";
import api from "../utills/api";

function Dashboard() {
  const [watchlist, setWatchlist] = useState([]);

  const fetchWatchlist = async () => {
    const res = await api.get("/watchlist");
    setWatchlist(res.data);
  };

  useEffect(() => {
    fetchWatchlist();
  }, []);

  const updateStatus = async (id, newStatus) => {
    await api.put(`/watchlist/${id}`, { status: newStatus });
    fetchWatchlist();
  };

  const removeItem = async (id) => {
    await api.delete(`/watchlist/${id}`);
    fetchWatchlist();
  };

  return (
    <div className="max-w-4xl mx-auto mt-6">
      <h2 className="text-2xl font-bold mb-4">🎬 My Watchlist</h2>

      {watchlist.length === 0 ? (
        <p className="text-gray-600">No items yet. Add something from search!</p>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {watchlist.map((item) => (
            <div key={item._id} className="bg-white shadow rounded p-2">
              <img
                src={item.poster}
                alt={item.title}
                className="w-full rounded"
              />
              <h3 className="font-semibold mt-2">{item.title}</h3>
              <p className="text-sm text-gray-500">Status: {item.status}</p>

              <div className="flex gap-2 mt-2">
                <button
                  onClick={() => updateStatus(item._id, "completed")}
                  className="bg-blue-600 text-white px-2 py-1 text-xs rounded"
                >
                  ✅ Completed
                </button>
                <button
                  onClick={() => updateStatus(item._id, "watching")}
                  className="bg-yellow-500 text-white px-2 py-1 text-xs rounded"
                >
                  👀 Watching
                </button>
              </div>

              <button
                onClick={() => removeItem(item._id)}
                className="bg-red-600 text-white w-full mt-2 py-1 text-sm rounded"
              >
                🗑 Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Dashboard;
