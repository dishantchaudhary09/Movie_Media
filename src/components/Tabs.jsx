import { useDispatch, useSelector } from "react-redux";
import { setactiveTab } from "../redux/features/searchSlice";
import { Link } from "react-router-dom";

function Tabs() {
  const tabs = [
    { value: "photos", label: "Photos" },
    { value: "videos", label: "Videos" },
  ];

  const dispatch = useDispatch();

  const activeTab = useSelector((state) => state.search.activeTab);

  return (
    <div
      className="
      flex
      flex-col
      sm:flex-row
      items-stretch
      sm:items-center
      justify-between
      gap-4
      "
    >
      {/* Tabs */}
      <div
        className="
        flex
        gap-2
        p-1
        rounded-full
        bg-white/5
        backdrop-blur-xl
        border
        border-white/10
        w-fit
        "
      >
        {tabs.map((tab) => (
          <button
            key={tab.value}
            onClick={() => dispatch(setactiveTab(tab.value))}
            type="button"
            className={`
            px-5
            py-2
            rounded-full
            text-sm
            font-semibold
            transition-all
            duration-300
            ${
              activeTab === tab.value
                ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/20 scale-105"
                : "text-slate-300 hover:bg-white/10"
            }
            `}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Collection Button */}
      <Link
        to="/CollectionPages"
        className="
        flex
        items-center
        justify-center
        px-5
        py-2
        rounded-full
        bg-white/5
        backdrop-blur-xl
        border
        border-white/10
        text-slate-300
        text-sm
        font-semibold
        transition-all
        duration-300
        hover:bg-white/10
        hover:text-white
        hover:scale-105
        "
      >
        ⭐ Collection
      </Link>
    </div>
  );
}

export default Tabs;
