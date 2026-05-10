import { useState } from "react";
import CChildComponent from "./CChildComponent";

const CParentComponent = () => {
  const [inputValue, setInputValue] = useState("");

  return (
    <div>
      <h1>Controlled Component Example</h1>

      <CChildComponent value={inputValue} setValue={setInputValue} />

      <p>
        <strong>Current Value:</strong> {inputValue || "—"}
      </p>
    </div>
  );
};

export default CParentComponent;
