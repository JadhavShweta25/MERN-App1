import { useEffect, useState } from "react";
import api from "../../api/axios";

function UsersList() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("name");
  const [order, setOrder] = useState("asc");
  const [loading, setLoading] = useState(true);

  const fetchUsers = async () => {
    try {
      const res = await api.get("/users", {
        params: { search, sortBy, order }
      });
      setUsers(res.data);
    } catch (err) {
      console.error("Error fetching users:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, [search, sortBy, order]);

  const toggleSort = (field) => {
    if (sortBy === field) {
      setOrder(order === "asc" ? "desc" : "asc");
    } else {
      setSortBy(field);
      setOrder("asc");
    }
  };

  if (loading) return <div className="text-center mt-10 text-xl">Loading...</div>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Users List</h1>

      <div className="flex justify-between items-center mb-4">
        <input
          type="text"
          placeholder="Search by name, email or address"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border rounded px-3 py-2 w-1/2"
        />
      </div>

      <table className="w-full border-collapse border">
        <thead>
          <tr className="bg-gray-200">
            <th className="p-2 cursor-pointer" onClick={() => toggleSort("name")}>
              Name {sortBy === "name" && (order === "asc" ? "↑" : "↓")}
            </th>
            <th className="p-2 cursor-pointer" onClick={() => toggleSort("email")}>
              Email {sortBy === "email" && (order === "asc" ? "↑" : "↓")}
            </th>
            <th className="p-2">Address</th>
            <th className="p-2 cursor-pointer" onClick={() => toggleSort("role")}>
              Role {sortBy === "role" && (order === "asc" ? "↑" : "↓")}
            </th>
            <th className="p-2">Rating (if Store Owner)</th>
          </tr>
        </thead>
        <tbody>
          {users.length > 0 ? (
            users.map((u) => (
              <tr key={u.id} className="border-b">
                <td className="p-2">{u.name}</td>
                <td className="p-2">{u.email}</td>
                <td className="p-2">{u.address}</td>
                <td className="p-2">{u.role}</td>
                <td className="p-2">
                  {u.role === "store_owner" ? u.rating?.toFixed(1) || "N/A" : "-"}
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td className="p-2 text-center" colSpan="5">
                No users found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default UsersList;
