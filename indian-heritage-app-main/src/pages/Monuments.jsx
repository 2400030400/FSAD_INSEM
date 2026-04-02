import { useSelector } from "react-redux";
import MonumentCard from "../components/MonumentCard";

function Monuments() {
  const monuments = useSelector((state) => state.heritage.monuments);

  return (
    <div>
      <h1>Famous Monuments</h1>
      <div className="grid">
        {monuments.map((m) => (
          <MonumentCard key={m.id} monument={m} />
        ))}
      </div>
    </div>
  );
}

export default Monuments;