import React, { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import axios from "axios";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function StoreRatings() {
  const { token } = useAuth();
  const [stores, setStores] = useState([]);
  const [search, setSearch] = useState("");
  const [userRatings, setUserRatings] = useState({});

  useEffect(() => {
    fetchStores();
  }, []);

  const fetchStores = async () => {
    try {
      const res = await axios.get("/api/stores", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setStores(res.data);
    } catch (err) {
      console.error("Error fetching stores:", err);
    }
  };

  const handleRatingChange = (storeId, rating) => {
    setUserRatings({ ...userRatings, [storeId]: rating });
  };

  const submitRating = async (storeId) => {
    try {
      await axios.post(
        `/api/stores/${storeId}/rate`,
        { rating: userRatings[storeId] },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert("Rating submitted");
      fetchStores();
    } catch (err) {
      console.error("Error submitting rating:", err);
    }
  };

  const filteredStores = stores.filter(
    (store) =>
      store.name.toLowerCase().includes(search.toLowerCase()) ||
      store.address.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Browse & Rate Stores</h1>
      <Input
        placeholder="Search by name or address"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="mb-4"
      />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredStores.map((store) => (
          <Card key={store.id}>
            <CardContent className="space-y-2">
              <h2 className="text-xl font-semibold">{store.name}</h2>
              <p className="text-gray-600">{store.address}</p>
              <p>Average Rating: {store.averageRating || "N/A"}</p>
              <p>Your Rating: {store.userRating || "Not submitted"}</p>
              <div className="flex items-center gap-2">
                <Input
                  type="number"
                  min="1"
                  max="5"
                  value={userRatings[store.id] || ""}
                  onChange={(e) =>
                    handleRatingChange(store.id, Number(e.target.value))
                  }
                />
                <Button onClick={() => submitRating(store.id)}>Submit</Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
