import { useState } from "react";
import AddressForm from "./AddressForm";
import BirthdayWish from "./BirthdayWish";
import "./styles.css";

export default function App() {
  const [address, setAddress] = useState("");
  const [screen, setScreen] = useState("form");

  const handleSubmit = (addr) => {
    setAddress(addr);
    setTimeout(() => setScreen("wish"), 400);
  };

  return (
    <div className="app-container">
      <div className={`screen ${screen === "form" ? "show" : "hide"}`}>
        <AddressForm onSubmit={handleSubmit} />
      </div>

      <div className={`screen ${screen === "wish" ? "show" : "hide"}`}>
        <BirthdayWish name="Her Name" />
      </div>
    </div>
  );
}
