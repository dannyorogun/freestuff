// pages/PostItem.jsx
import { useState } from "react"
import api from "../services/api"
import { useNavigate } from "react-router-dom"

export default function PostItem() {
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [image, setImage] = useState(null)

  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()

    try {
      const formData = new FormData()

      formData.append("title", title)
      formData.append("description", description)
      formData.append("image", image)

      await api.post("/items", formData, {
        headers: {
          "Content-Type": "multipart/form-data"
        }
      })

      navigate("/home")
    } catch (err) {
      console.error(err)
    }
  }

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">Post Item</h1>

      <form onSubmit={handleSubmit} className="max-w-md">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Title"
          className="w-full mb-3 p-2 border rounded"
        />

        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Description"
          className="w-full mb-3 p-2 border rounded"
        />

        {/* ✅ Image upload */}
        <input
          type="file"
          onChange={(e) => setImage(e.target.files[0])}
          className="w-full mb-3"
        />

        <button className="bg-green-500 text-white p-2 rounded w-full">
          Post Item
        </button>
      </form>
    </div>
  )
}