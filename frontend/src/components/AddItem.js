import { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

function AddItem() {
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [priority, setPriority] = useState("Medium");

  const addItem = async () => {
    if (!name || !category) {
      toast.error("Please fill all fields ⚠️");
      return;
    }

    try {
      console.log("Sending:", { name, category, priority });

      await axios.post("http://localhost:5001/add", {
        name,
        category,
        priority,
      });

      toast.success("Item added successfully ✅");

      setName("");
      setCategory("");
      setPriority("Medium");
    } catch (err) {
      console.error("ERROR:", err);
      toast.error("Error adding item ❌");
    }
  };

  return (
    <div style={{ marginBottom: "20px" }}>
      <h2>Add Item 🛒</h2>

      <input
        placeholder="Item name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <select value={category} onChange={(e) => setCategory(e.target.value)}>
        <option value="">Select Category</option>
        <option value="Vegetables">Vegetables</option>
        <option value="Fruits">Fruits</option>
        <option value="Dairy">Dairy</option>
        <option value="Bakery">Bakery</option>
      </select>

      <select value={priority} onChange={(e) => setPriority(e.target.value)}>
        <option value="High">High 🔴</option>
        <option value="Medium">Medium 🟡</option>
        <option value="Low">Low 🟢</option>
      </select>

      <button onClick={addItem}>Add ➕</button>
    </div>
  );
}

export default AddItem;