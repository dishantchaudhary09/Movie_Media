import { useDispatch, useSelector } from "react-redux";
import { setactiveTab } from "../redux/features/searchSlice";
import { Link } from "react-router-dom";

function Tabs() {
  const tabs = ["Photos", "Videos"];
  const dispatch = useDispatch();
  const activeTab = useSelector((state) => state.search.activeTab);
  return (
    <div className="flex items-center justify-between">
      <div className="flex gap-3">
        {tabs.map((elem, idx) => (
          <button
            key={idx}
            onClick={() => dispatch(setactiveTab(elem))}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-transform duration-150 ${
              activeTab == elem
                ? " from-accent-1 to-accent-2 text-white shadow-md"
                : "bg-transparent text-slate-300 border border-transparent hover:bg-white/5"
            }`}
          >
            {elem}
          </button>
        ))}
      </div>

      <Link to="/CollectionPages" className="text-slate-300 hover:text-white">
        Collection
      </Link>
    </div>
  );
}

export default Tabs;
