import { useEffect, useState } from "react";
import api from "../../api/axios";

function StoreDashboard() {
  const [store, setStore] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchStoreDetails = async () => {
    try {
      const res = await api.get("/store/dashboard");
      setStore(res.data);
    } catch (err) {
      console.error("Error fetching store dashboard:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStoreDetails();
  }, []);

  if (loading) return <div className="text-center mt-10 text-xl">Loading...</div>;

  if (!store) return <div className="text-center mt-10 text-xl">No store data found</div>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">{store.name} - Dashboard</h1>
      <p className="mb-4">
        <span className="font-semibold">Address:</span> {store.address}
      </p>
      <p className="mb-6">
        <span className="font-semibold">Average Rating:</span>{" "}
        {store.avgRating ? store.avgRating.toFixed(1) : "No ratings yet"}
      </p>

      <h2 className="text-xl font-semibold mb-4">Ratings Submitted by Users</h2>
      <table className="w-full border-collapse border">
        <thead>
          <tr className="bg-gray-200">
            <th className="p-2">User Name</th>
            <th className="p-2">Email</th>
            <th className="p-2">Rating</th>
          </tr>
        </thead>
        <tbody>
          {store.ratings.length > 0 ? (
            store.ratings.map((rating, index) => (
              <tr key={index} className="border-b">
                <td className="p-2">{rating.userName}</td>
                <td className="p-2">{rating.userEmail}</td>
                <td className="p-2">{rating.rating}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td className="p-2 text-center" colSpan="3">
                No ratings yet
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default StoreDashboard;
