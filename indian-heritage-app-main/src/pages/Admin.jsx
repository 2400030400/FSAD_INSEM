import { useDispatch } from "react-redux";
import { addMonument } from "../features/heritageSlice";
import { useState } from "react";

function Admin() {
  const dispatch = useDispatch();
  const [name, setName] = useState("");
  const [location, setLocation] = useState("");

  const handleSubmit = () => {
    dispatch(
      addMonument({
        id: Date.now(),
        name,
        location,
        description: "New monument added by admin.",
        image: "https://source.unsplash.com/800x600/?india,monument",
      })
    );
    setName("");
    setLocation("");
  };

  return (
    <div>
      <h1>Admin Panel</h1>
      <input
        placeholder="Monument Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        placeholder="Location"
        value={location}
        onChange={(e) => setLocation(e.target.value)}
      />
      <button onClick={handleSubmit}>Add Monument</button>
    </div>
  );
}

export default Admin;