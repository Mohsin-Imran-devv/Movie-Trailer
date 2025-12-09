import { useState } from "react";

const InputBar = ({ setVideo, setSearchQuery }) => {
  const [value, setValue] = useState("");

  function handleCheck() {
    if (value.trim() === "") return;
    setVideo(value.trim());
    setSearchQuery(value.trim());
    setValue("");
  }

  function handleKeyPress(e) {
    if (e.key === "Enter") {
      handleCheck();
    }
  }

  return (
    <div className="vidMain">
      <div className="form-floating mb-3">
        <input
          type="text"
          className="form-control"
          id="floatingInput"
          placeholder="movie..."
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyPress={handleKeyPress}
        />
        <label htmlFor="floatingInput">🎥 Movie Name</label>
      </div>
      <button className="btn btn-dark" onClick={handleCheck}>
        🔍 Search
      </button>
    </div>
  );
};

export default InputBar;