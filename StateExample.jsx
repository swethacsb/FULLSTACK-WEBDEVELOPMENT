import { useState } from "react";

export default function StateExample() {
  const [count, setCount] = useState(0);

  function buttonclick() {
    setCount(prev => prev + 1);
  }

  return (
    <>
     {/* Internal CSS */}
      <style>
        {`
          .heading {
            color: #0a0111ff;
            font-size: 32px;
            text-align: center;
            margin-bottom: 20px;
          }
        `}
      </style>

      <h1 className="heading">State Example</h1>

      <button
        onClick={buttonclick}
        style={{ background: "#A039E5", color: "pink" }}
      >
        Visitor Count = {count}
      </button>
    </>
  );
}
