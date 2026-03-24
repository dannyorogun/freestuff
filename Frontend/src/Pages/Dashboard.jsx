// pages/Dashboard.jsx
import { useEffect, useState } from "react"
import api from "../services/api"

export default function Dashboard() {
  const [items, setItems] = useState([])

  useEffect(() => {
    api.get("/users/me/items")
      .then(res => setItems(res.data))
      .catch(err => console.error(err))
  }, [])

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">My Items</h1>

      <div className="grid grid-cols-3 gap-4">
        {items.map(item => (
          <div key={item.id} className="border p-4 rounded">
            <h2 className="font-bold">{item.title}</h2>
            <p>{item.description}</p>
            <p className="text-sm text-gray-500">
              {item.claimed ? "Claimed" : "Available"}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}