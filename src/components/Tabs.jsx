import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { setactiveTab } from "../redux/features/searchSlice";
import { Link } from "react-router-dom";

function Tabs() {
  const tabs = ["photos", "videos"];
  const dispatch = useDispatch();
  const activeTab = useSelector((state) => state.search.activeTab);
  return (
    <div className="flex justify-between">
      <div className=" flex gap-6">
        {tabs.map((elem, idx) => {
          return (
            <button
              className={`${activeTab == elem ? "bg-blue-700" : "bg-gray-500"} ml-10 cursor-pointer px-4 py-4 rounded active:scale-95 transition-shadow`}
              key={idx}
              onClick={() => {
                dispatch(setactiveTab(elem));
                console.log(elem);
              }}
            >
              {elem}
            </button>
          );
        })}
      </div>
      <Link to="/CollectionPages">
        <h2 className="text-white mr-10">Collection</h2>
      </Link>
      
    </div>
  );
}

export default Tabs;
