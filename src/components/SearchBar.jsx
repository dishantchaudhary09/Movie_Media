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
        className="flex gap-4 items-center glass p-4 sm:p-6 rounded-lg"
      >
        <input
          type="text"
          placeholder="Search anything..."
          className="flex-1 bg-transparent placeholder:text-slate-400 border border-transparent focus:border-accent-2 px-4 py-3 rounded-md text-lg outline-none"
          value={text}
          required
          onChange={(e) => {
            settext(e.target.value);
          }}
        />
        <button className="futuristic-btn" aria-label="Search">
          Search
        </button>
      </form>
    </div>
  );
}

export default SearchBar;
