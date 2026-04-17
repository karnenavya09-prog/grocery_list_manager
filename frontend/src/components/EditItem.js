import { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";

function EditItem({ item, onUpdate, onCancel }) {
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [priority, setPriority] = useState("Medium");

  // 🔥 Fill data when item is selected
  useEffect(() => {
    if (item) {
      setName(item.name);
      setCategory(item.category);
      setPriority(item.priority);
    }
  }, [item]);

  // ✅ UPDATE FUNCTION
  const handleUpdate = async () => {
    if (!item) return;

    try {
      console.log("Updating item:", item.id);

      await axios.put(`http://localhost:5001/update/${item.id}`, {
        name,
        category,
        priority,
      });

      toast.success("Item updated ✅");

      onUpdate();   // refresh list
      onCancel();   // close edit form
    } catch (err) {
      console.error(err);
      toast.error("Update failed ❌");
    }
  };

  return (
    <div style={{ marginTop: "20px" }}>
      <h3>Edit Item ✏️</h3>

      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        style={{ padding: "8px", marginRight: "10px" }}
      />

      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        style={{ padding: "8px", marginRight: "10px" }}
      >
        <option>Vegetables</option>
        <option>Fruits</option>
        <option>Dairy</option>
        <option>Bakery</option>
      </select>

      <select
        value={priority}
        onChange={(e) => setPriority(e.target.value)}
        style={{ padding: "8px", marginRight: "10px" }}
      >
        <option value="High">High 🔴</option>
        <option value="Medium">Medium 🟡</option>
        <option value="Low">Low 🟢</option>
      </select>

      <button onClick={handleUpdate}>Update ✅</button>
      <button onClick={onCancel} style={{ marginLeft: "10px" }}>
        Cancel ❌
      </button>
    </div>
  );
}

export default EditItem;