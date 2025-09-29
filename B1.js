import React, { useState } from "react";

function TextCounter() {
  const [text, setText] = useState("");

  const handleChange = (e) => {
    setText(e.target.value.slice(0, 100)); 
  };

  return (
    <div>
      <h2>1 Bộ đếm ký tự</h2>
      <input
        type="text"
        value={text}
        onChange={handleChange}
        placeholder="Nhập văn bản..."
      />
      <p>
        Số ký tự: {text.length}{" "}
        {text.length >= 100 && (
          <span style={{ color: "red" }}> (Đã vượt quá 100 ký tự!)</span>
        )}
      </p>
    </div>
  );
}

export default TextCounter;
