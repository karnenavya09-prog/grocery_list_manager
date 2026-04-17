import { useState } from "react";
import AddItem from "./components/AddItem";
import ItemList from "./components/ItemList";
import Login from "./components/Login";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(
    localStorage.getItem("loggedIn") === "true"
  );

  return (
    <div style={{ textAlign: "center" }}>
      <h1>🛒 Grocery List Manager</h1>

      {!isLoggedIn ? (
        <Login setIsLoggedIn={setIsLoggedIn} />
      ) : (
        <>
          <AddItem />
          {/* ✅ PASS HERE */}
          <ItemList setIsLoggedIn={setIsLoggedIn} />
        </>
      )}

      <ToastContainer />
    </div>
  );
}

export default App;