import React from "react";
import { useSelector } from "react-redux";
import CollectionCard from "../components/CollectionCard";
function CollectionPages() {
  const collection = useSelector((state) => state.collection.items);
  return (
    <div className="flex justify-center w-full flex-wrap gap-6 overflow-auto">
      {collection.map((item, idx) => {
        return (
          <div key={idx}>
            <CollectionCard item={item} />
          </div>
        );
      })}
    </div>
  );
}

export default CollectionPages;
