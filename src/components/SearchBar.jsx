import { useState } from "react";
import { setQuery } from "../redux/features/searchSlice";
import { useDispatch } from "react-redux";

function SearchBar() {
  const [text, setText] = useState("");
  const dispatch = useDispatch();

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        dispatch(setQuery(text));
        setText("");
      }}
      className="
      w-full
      flex
      flex-col
      sm:flex-row
      gap-3
      items-stretch
      sm:items-center
      rounded-2xl
      p-3
      sm:p-4
      bg-white/5
      backdrop-blur-xl
      border
      border-white/10
      shadow-lg
      "
    >
      {/* Input Box */}
      <div className="relative flex-1">
        <input
          type="text"
          placeholder="Search images, videos..."
          className="
          w-full
          bg-transparent
          text-white
          placeholder:text-slate-400
          border
          border-white/10
          focus:border-cyan-400
          focus:ring-2
          focus:ring-cyan-400/20
          px-5
          py-3
          rounded-xl
          outline-none
          transition-all
          duration-300
          text-sm
          sm:text-base
          "
          value={text}
          required
          onChange={(e) => setText(e.target.value)}
        />
      </div>

      {/* Search Button */}
      <button
        type="submit"
        className="
        w-full
        sm:w-auto
        px-6
        py-3
        rounded-xl
        bg-gradient-to-r
        from-cyan-500
        to-blue-600
        text-white
        font-semibold
        shadow-lg
        shadow-cyan-500/20
        transition-all
        duration-300
        hover:scale-105
        hover:shadow-cyan-400/40
        active:scale-95
        "
      >
        🔍 Search
      </button>
    </form>
  );
}

export default SearchBar;
