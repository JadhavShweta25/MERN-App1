import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios";

function AddUser() {
  const [form, setForm] = useState({ name: "", email: "", address: "", password: "", role: "user" });
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      await api.post("/admin/users", form);
      navigate("/admin/users");
    } catch (err) {
      setMessage(err.response?.data?.message || "Error adding user");
    }
  };

  return (
    <div className="p-6 max-w-lg mx-auto">
      <h2 className="text-2xl font-semibold mb-4">Add New User</h2>
      <form onSubmit={handleSubmit}>
        <input
          name="name"
          placeholder="Name (20-60 chars)"
          className="border p-2 mb-3 w-full"
          value={form.name}
          onChange={handleChange}
          minLength="20"
          maxLength="60"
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
          placeholder="Address (max 400 chars)"
          className="border p-2 mb-3 w-full"
          value={form.address}
          onChange={handleChange}
          maxLength="400"
        />
        <input
          name="password"
          placeholder="Password"
          type="password"
          className="border p-2 mb-3 w-full"
          value={form.password}
          onChange={handleChange}
          required
        />
        <select name="role" className="border p-2 mb-3 w-full" value={form.role} onChange={handleChange}>
          <option value="user">Normal User</option>
          <option value="store_owner">Store Owner</option>
          <option value="admin">Admin</option>
        </select>
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">Add User</button>
      </form>
      {message && <p className="mt-4 text-red-600">{message}</p>}
    </div>
  );
}

export default AddUser;
