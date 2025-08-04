import { useEffect, useState } from "react";
import api from "../../api/axios";

function StoreList() {
  const [stores, setStores] = useState([]);
  const [search, setSearch] = useState("");

  const fetchStores = async () => {
    try {
      const res = await api.get(`/admin/stores?search=${search}`);
      setStores(res.data);
    } catch (err) {
      console.error("Error fetching stores:", err);
    }
  };

  useEffect(() => {
    fetchStores();
  }, [search]);

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">Manage Stores</h1>
      <input
        type="text"
        placeholder="Search stores..."
        className="border p-2 mb-4 w-full"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <table className="w-full border-collapse border">
        <thead className="bg-gray-200">
          <tr>
            <th className="p-2">Name</th>
            <th className="p-2">Email</th>
            <th className="p-2">Address</th>
            <th className="p-2">Avg Rating</th>
          </tr>
        </thead>
        <tbody>
          {stores.length > 0 ? (
            stores.map((store) => (
              <tr key={store.id} className="border-b">
                <td className="p-2">{store.name}</td>
                <td className="p-2">{store.email}</td>
                <td className="p-2">{store.address}</td>
                <td className="p-2">{store.avgRating.toFixed(1)}</td>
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

export default StoreList;
