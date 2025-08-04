import { useEffect, useState } from "react";
import api from "../../api/axios";

function Home() {
  const [stores, setStores] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [myRatings, setMyRatings] = useState({});

  const fetchStores = async () => {
    try {
      const res = await api.get("/stores", { params: { search } });
      setStores(res.data);
    } catch (err) {
      console.error("Error fetching stores:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleRating = async (storeId, ratingValue) => {
    try {
      await api.post("/ratings", { storeId, rating: ratingValue });
      setMyRatings((prev) => ({ ...prev, [storeId]: ratingValue }));
      fetchStores(); // refresh overall rating
    } catch (err) {
      console.error("Error submitting rating:", err);
    }
  };

  useEffect(() => {
    fetchStores();
  }, [search]);

  if (loading) return <div className="text-center mt-10 text-xl">Loading...</div>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Stores</h1>

      <input
        type="text"
        placeholder="Search stores by name or address"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="border rounded px-3 py-2 w-1/2 mb-6"
      />

      <table className="w-full border-collapse border">
        <thead>
          <tr className="bg-gray-200">
            <th className="p-2">Store Name</th>
            <th className="p-2">Address</th>
            <th className="p-2">Overall Rating</th>
            <th className="p-2">Your Rating</th>
          </tr>
        </thead>
        <tbody>
          {stores.length > 0 ? (
            stores.map((store) => (
              <tr key={store.id} className="border-b">
                <td className="p-2">{store.name}</td>
                <td className="p-2">{store.address}</td>
                <td className="p-2">{store.avgRating?.toFixed(1) || "No ratings"}</td>
                <td className="p-2">
                  {[1, 2, 3, 4, 5].map((num) => (
                    <button
                      key={num}
                      onClick={() => handleRating(store.id, num)}
                      className={`px-2 ${myRatings[store.id] === num ? "text-yellow-500 font-bold" : "text-gray-400"}`}
                    >
                      ★
                    </button>
                  ))}
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td className="p-2 text-center" colSpan="4">
                No stores found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default Home;
