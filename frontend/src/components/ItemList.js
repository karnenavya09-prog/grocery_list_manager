import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import Chart from "./Chart";
import EditItem from "./EditItem";
function ItemList({ setIsLoggedIn }) {
  const [items, setItems] = useState([]);

  // ✏️ Edit states
  const [editItemData, setEditItemData] = useState(null);
  const [newName, setNewName] = useState("");
  const [newCategory, setNewCategory] = useState("");
  const [newPriority, setNewPriority] = useState("Medium");

  // 🔍 Filter + Search
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");

  // ⏳ Loading + Dark mode
  const [loading, setLoading] = useState(true);
  const [dark, setDark] = useState(false);

  // 🔄 Fetch items
  const fetchItems = async () => {
    setLoading(true);
    const res = await axios.get("http://localhost:5001/items");

    const updated = res.data.map(item => ({
      ...item,
      completed: item.completed || false,
      priority: item.priority || "Medium"
    }));

    setItems(updated);
    setLoading(false);
  };

  // ❌ Delete item
  const deleteItem = async (id) => {
    if (!window.confirm("Delete this item?")) return;

    await axios.delete(`http://localhost:5001/delete/${id}`);
    toast.success("Deleted ❌");
    fetchItems();
  };

  // ✏️ Edit item
  const editItem = (item) => {
    setEditItemData(item);
    setNewName(item.name);
    setNewCategory(item.category);
    setNewPriority(item.priority || "Medium");
  };

  // ✅ Update item
  const updateItem = async () => {
    console.log("UPDATE CLICKED");

    try {
      const res = await axios.put(
        `http://localhost:5001/update/${editItemData.id}`,
        {
          name: newName,
          category: newCategory,
          priority: newPriority,
        }
      );

      console.log("RESPONSE:", res.data);

      toast.success("Item updated ✅");

      setEditItemData(null);
      fetchItems();
    } catch (err) {
      console.error("UPDATE ERROR:", err);
      toast.error("Update failed ❌");
    }
  };

  // ✅ Toggle complete
  const toggleComplete = (id) => {
    setItems(items.map(item =>
      item.id === id ? { ...item, completed: !item.completed } : item
    ));
  };

  // 🎨 Priority color
  const getPriorityColor = (priority) => {
    if (priority === "High") return "red";
    if (priority === "Medium") return "orange";
    return "green";
  };

  // 📄 Export
  const exportData = () => {
    const dataStr = JSON.stringify(items, null, 2);
    const blob = new Blob([dataStr], { type: "application/json" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "grocery-list.json";
    a.click();
  };

  useEffect(() => {
    fetchItems();
  }, []);

  const filteredItems = items.filter(
    (item) =>
      (filter === "All" || item.category === filter) &&
      item.name.toLowerCase().includes(search.toLowerCase())
  );
  const logout = () => {
  localStorage.removeItem("loggedIn");
  setIsLoggedIn(false);
};

  return (
    <div
      style={{
        background: dark ? "#1e1e1e" : "#f5f5f5",
        color: dark ? "white" : "black",
        minHeight: "100vh",
        padding: "20px"
      }}
    >
      <h2>🛒 Grocery Items</h2>

      {/* 🌙 Dark Mode */}
      <button onClick={() => setDark(!dark)}>
        {dark ? "☀️ Light" : "🌙 Dark"}
      </button>

      <h3>Total Items: {items.length}</h3>

      {/* 🔍 Search */}
      <input
        placeholder="Search..."
        onChange={(e) => setSearch(e.target.value)}
        style={{ padding: "8px", marginRight: "10px" }}
      />

      {/* 🔍 Filter */}
      <select onChange={(e) => setFilter(e.target.value)}>
        <option>All</option>
        <option>Vegetables</option>
        <option>Fruits</option>
        <option>Dairy</option>
        <option>Bakery</option>
      </select>

      {/* 📄 Export */}
      <button onClick={exportData} style={{ marginLeft: "10px" }}>
        Export 📄
      </button>
      {/* 🚪 Logout */}
      <button onClick={logout} style={{ marginLeft: "10px" }}>
        Logout 
      </button>

      {/* ⏳ Loading */}
      {loading ? (
        <p>Loading... ⏳</p>
      ) : (
        <>
          {filteredItems.length === 0 && <p>No items found 🛒</p>}

          {filteredItems.map((item) => (
            <div
              key={item.id}
              style={{
                background: dark ? "#2c2c2c" : "#fff",
                padding: "15px",
                margin: "15px 0",
                borderRadius: "15px",
                boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center"
              }}
            >
              <div>
                <h3 style={{
                  textDecoration: item.completed ? "line-through" : "none"
                }}>
                  {item.name}
                </h3>

                <p>{item.category}</p>

                <p style={{ color: getPriorityColor(item.priority) }}>
                  {item.priority}
                </p>
              </div>

              <div>
                <input
                  type="checkbox"
                  checked={item.completed}
                  onChange={() => toggleComplete(item.id)}
                />

                <button onClick={() => deleteItem(item.id)}>❌</button>
                <button onClick={() => editItem(item)}>✏️</button>
              </div>
            </div>
          ))}
          {editItemData && (
  <EditItem
    item={editItemData}
    onUpdate={fetchItems}
    onCancel={() => setEditItemData(null)}
  />
)}

          {/* 📊 Chart */}
          <div style={{ marginTop: "30px" }}>
            <Chart items={filteredItems} />
          </div>
        </>
      )}

      {/* ✏️ FINAL EDIT UI */}
      {editItemData && (
        <div
          style={{
            marginTop: "20px",
            padding: "15px",
            background: dark ? "#2c2c2c" : "#fff",
            borderRadius: "10px",
            boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
          }}
        >
          <h3>Edit Item ✏️</h3>

          <input
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            style={{ padding: "8px", marginRight: "10px" }}
          />

          <select
            value={newCategory}
            onChange={(e) => setNewCategory(e.target.value)}
            style={{ padding: "8px", marginRight: "10px" }}
          >
            <option>Vegetables</option>
            <option>Fruits</option>
            <option>Dairy</option>
            <option>Bakery</option>
          </select>

          <select
            value={newPriority}
            onChange={(e) => setNewPriority(e.target.value)}
            style={{ padding: "8px", marginRight: "10px" }}
          >
            <option value="High">High 🔴</option>
            <option value="Medium">Medium 🟡</option>
            <option value="Low">Low 🟢</option>
          </select>

          <button
            onClick={updateItem}
            style={{
              background: "#2575fc",
              color: "white",
              padding: "8px 15px",
              border: "none",
              borderRadius: "5px"
            }}
          >
            Update ✅
          </button>
        </div>
      )}

      {/* Footer */}
      <p style={{ textAlign: "center", marginTop: "30px" }}>
        © Grocery Manager | Developed by Navya
      </p>
    </div>
  );
}

export default ItemList;