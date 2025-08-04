import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios";

function AddStore() {
  const [form, setForm] = useState({ name: "", email: "", address: "", ownerId: "" });
  const [owners, setOwners] = useState([]);
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchOwners = async () => {
      try {
        const res = await api.get("/admin/users?role=store_owner");
        setOwners(res.data);
      } catch (err) {
        console.error("Error fetching owners:", err);
      }
    };
    fetchOwners();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      await api.post("/admin/stores", form);
      navigate("/admin/stores");
    } catch (err) {
      setMessage(err.response?.data?.message || "Error adding store");
    }
  };

  return (
    <div className="p-6 max-w-lg mx-auto">
      <h2 className="text-2xl font-semibold mb-4">Add New Store</h2>
      <form onSubmit={handleSubmit}>
        <input
          name="name"
          placeholder="Store Name"
          className="border p-2 mb-3 w-full"
          value={form.name}
          onChange={handleChange}
          required
        />
        <input
          name="email"
          placeholder="Email"
          type="email"
          className="border p-2 mb-3 w-full"
          value={form.email}
          onChange={handleChange}
          required
        />
        <input
          name="address"
          placeholder="Address"
          className="border p-2 mb-3 w-full"
          value={form.address}
          onChange={handleChange}
          maxLength="400"
        />
        <select name="ownerId" className="border p-2 mb-3 w-full" value={form.ownerId} onChange={handleChange} required>
          <option value="">Select Store Owner</option>
          {owners.map((owner) => (
            <option key={owner.id} value={owner.id}>{owner.name} ({owner.email})</option>
          ))}
        </select>
        <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded">Add Store</button>
      </form>
      {message && <p className="mt-4 text-red-600">{message}</p>}
    </div>
  );
}

export default AddStore;
