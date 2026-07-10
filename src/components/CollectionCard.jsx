import { useDispatch } from "react-redux";
import { removeCollection } from "../redux/features/collectionSlice";

function CollectionCard({ item }) {
  const dispatch = useDispatch();

  const removeFromCollection = () => {
    dispatch(removeCollection(item.id));
  };

  return (
    <div
      className="
      group relative overflow-hidden rounded-2xl
      w-full h-80
      bg-gray-900
      shadow-lg
      "
    >
      {/* Media */}
      <div className="h-full w-full">
        {item.type === "photo" && (
          <img
            className="
            h-full w-full object-cover
            transition duration-500
            group-hover:scale-110
            "
            src={item.src}
            alt={item.title}
          />
        )}

        {item.type === "video" && (
          <video
            className="
            h-full w-full object-cover
            transition duration-500
            group-hover:scale-110
            "
            autoPlay
            loop
            muted
            playsInline
            src={item.src}
          />
        )}
      </div>

      {/* Bottom Overlay */}
      <div
        className="
        absolute bottom-0 left-0 w-full
        p-4 pt-12
        bg-gradient-to-t
        from-black/90
        via-black/50
        to-transparent
        "
      >
        <div className="flex items-end justify-between gap-3">
          {/* Caption */}
          <h2
            className="
            text-white
            text-sm sm:text-base
            font-semibold
            capitalize
            line-clamp-2
            flex-1
            "
          >
            {item.title || "Untitled Media"}
          </h2>

          {/* Remove Button */}
          <button
            onClick={removeFromCollection}
            className="
            shrink-0
            px-4 py-2
            rounded-full
            bg-red-500/80
            backdrop-blur-md
            border border-white/20
            text-white
            text-sm
            font-medium
            transition-all
            hover:bg-red-600
            active:scale-90
            "
          >
            Remove
          </button>
        </div>
      </div>
    </div>
  );
}

export default CollectionCard;
