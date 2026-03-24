// pages/Home.jsx
import { useEffect, useState } from "react"
import api from "../services/api"

export default function Home() {
  const [items, setItems] = useState([])

  useEffect(() => {
    api.get("/items")
      .then(res => setItems(res.data))
      .catch(err => console.error(err))
  }, [])

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Available Items</h1>

      <div className="grid grid-cols-3 gap-4">
        {items.map(item => (
          <div key={item.id} className="bg-white rounded-xl shadow-md p-4 hover:shadow-xl transition">

            {/* ✅ show image only if exists */}
            {item.image && (
              <img
                src={`http://localhost:5001/uploads/${item.image}`}
                className="h-40 w-full object-cover rounded"
              />
            )}

            <h2 className="text-lg font-bold mt-2">{item.title}</h2>
            <p className="text-gray-600">{item.description}</p>

            <button
              onClick={() => api.put(`/items/${item.id}/claim`)}
              className="bg-red-500 text-white px-3 py-1 mt-2 rounded"
            >
              Claim
            </button>

          </div>
        ))}
      </div>
    </div>
  )
}