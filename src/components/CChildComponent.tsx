import React from "react";

export interface Props {
  value: string;
  setValue: React.Dispatch<React.SetStateAction<string>>;
}

const CChildComponent = ({ value, setValue }: Props) => {
  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setValue(event.target.value);
  };

  return (
    <form>
      <label htmlFor="name">Name: </label>
      <input id="name" type="text" value={value} onChange={handleChange} />
    </form>
  );
};

export default CChildComponent;
