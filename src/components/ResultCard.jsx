import React from "react";
import { useDispatch } from "react-redux";
import { addCollection } from "../redux/features/collectionSlice";

function ResultCard({ item }) {
  const dispatch = useDispatch();
  const addToCollection = (item) => {
    dispatch(addCollection(item));
  };
  return (
    <div
      className={`w-[18vw] relative h-80 bg-white rounded-xl overflow-hidden
  `}
    >
      <div className="h-full ">
        {item.type == "photo" ? (
          <img
            className="h-full w-full object-cover object-center blocked"
            src={item.src}
          />
        ) : (
          ""
        )}
        {item.type == "video" ? (
          <video
            className="h-full w-full object-cover object-center"
            autoPlay
            loop
            muted
            src={item.src}
          />
        ) : (
          ""
        )}
      </div>
      <div
        id="button"
        className="bottom-0 h-[35%] px-6 py-10 w-full absolute justify-between gap-3 items-center text-white flex"
      >
        <h2 className="text-lg font-semibold capitalize h-14 overflow-hidden">
          {item.title}
        </h2>
        <button
          onClick={(e) => {
                addToCollection(item);
            e.preventDefault();
            e.stopPropagation();
        
          }}
          className="bg-blue-600 rounded text-white px-3 py-1 cursor-pointer font-medium
  transition-transform duration-300 active:scale-90"
        >
          Save
        </button>
      </div>
    </div>
  );
}

export default ResultCard;
