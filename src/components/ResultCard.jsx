import { useDispatch } from "react-redux";
import { addCollection } from "../redux/features/collectionSlice";

function ResultCard({ item }) {
  const dispatch = useDispatch();

  const addToCollection = (item) => {
    dispatch(addCollection(item));
  };

  const mediaSrc = item.src || item.thumbnail || "";

  return (
    <div
      className="
      group relative overflow-hidden rounded-3xl
      bg-slate-900
      shadow-2xl shadow-slate-950/40
      transition-all duration-300
      hover:-translate-y-1
      hover:shadow-accent-2/30
      "
    >
      {/* Media */}
      <div className="aspect-[4/5] w-full overflow-hidden bg-slate-900">
        {item.type === "photo" ? (
          <img
            className="
            h-full w-full object-cover object-center
            transition duration-500
            group-hover:scale-110
            "
            src={mediaSrc}
            alt={item.title}
          />
        ) : item.type === "video" ? (
          <video
            className="
            h-full w-full object-cover object-center
            "
            autoPlay
            loop
            muted
            playsInline
            src={mediaSrc}
            poster={item.thumbnail}
          />
        ) : (
          <div
            className="
          flex h-full items-center justify-center
          bg-slate-800 text-slate-200
          "
          >
            No preview
          </div>
        )}
      </div>

      {/* Bottom Overlay */}
      <div
        className="
        absolute bottom-0 left-0 w-full
        p-4 pt-14
        bg-gradient-to-t
        from-black/90
        via-black/50
        to-transparent
        "
      >
        <div className="flex items-end justify-between gap-3">
          {/* Caption */}
          <div className="min-w-0 flex-1">
            <h2
              className="
              text-sm sm:text-base
              font-semibold
              text-white
              line-clamp-2
              "
            >
              {item.title || "Untitled"}
            </h2>
          </div>

          {/* Save Button */}
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              addToCollection(item);
            }}
            className="
            shrink-0
            rounded-full
            bg-white/20
            backdrop-blur-md
            border border-white/30
            px-4 py-2
            text-xs sm:text-sm
            font-semibold
            text-white
            transition-all duration-300
            hover:bg-white
            hover:text-black
            active:scale-90
            "
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}

export default ResultCard;
