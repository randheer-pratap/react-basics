import { useRef } from "react";

function UnControlledComponent() {
  // Ref will point to an HTMLInputElement or be null initially
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = () => {
    // Guard against null before accessing .value
    if (!inputRef.current) {
      return;
    }

    console.log(inputRef.current.value);
  };

  return (
    <div>
      <input type="text" ref={inputRef} />
      <button type="button" onClick={handleSubmit}>
        Submit
      </button>
    </div>
  );
}

export default UnControlledComponent;
