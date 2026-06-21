import React from "react";
import { useState } from "react";
import { setQuery } from "../redux/features/searchSlice";
import { useDispatch } from "react-redux";
function SearchBar() {
  const [text, settext] = useState("");

  const dispatch = useDispatch();

  return (
    <div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          dispatch(setQuery(text));
          settext("");
        }}
        className="flex gap-5 bg-gyay-900 p-10"
      >
        <input
          type="text"
          placeholder="Search anything..."
          className="border-2 w-full px-4 py-2 text-xl rounded outline-none"
          value={text}
          required
          onChange={(e) => {
            settext(e.target.value);
          }}
        />
        <button className="active:scale-95 cursor-pointer">Search</button>
      </form>
    </div>
  );
}

export default SearchBar;
