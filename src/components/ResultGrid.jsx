import React, { useState } from "react";
import ResultCard from "./ResultCard";
import { useEffect } from "react";
import { fetchPhoto, fetchVideos } from "../api/MediaApi";
import {
  setQuery,
  setLoading,
  setError,
  setresults,
} from "../redux/features/searchSlice";
import { useDispatch, useSelector } from "react-redux";

function ResultGrid() {

  const dispatch = useDispatch();
  const { query, activeTab, results, loading, error } = useSelector(
    (store) => store.search,
  );

  useEffect(() => {
    if (!query.trim()) return;
    const getData = async () => {
      try {
        dispatch(setLoading(true));
        let data;
        if (activeTab == "photos") {
          let res = await fetchPhoto(query);
          data = res.results.map((item) => ({
            id: item.id,
            type: "photo",
            title: item.alt_description,
            thumbnail: item.urls.small,
            src: item.urls.small,
            url:item.links.html
          }));
        }
        if (activeTab == "videos") {
          let res = await fetchVideos(query);
          data = res.videos.map((item) => ({
            id: item.id,
            type: "video",
            title: item.user.name || "video",
            thumbnail: item.image,
            src: item.video_files?.[0]?.link,
            url: item.links.html,
          }));
        }
        dispatch(setLoading(false));
        dispatch(setresults(data));
      
        
      } catch (error) {
        dispatch(setError(error.message));
      }
    };
    getData();
  }, [query, activeTab]);
  if (error) return <h1>Error</h1>;
  if (loading) return <h1>Loading...</h1>

  return <div className="flex justify-center w-full flex-wrap gap-6 overflow-auto">
    {results.map((item, idx) => {
      return (
        <div key={idx}>
          <a href={item.url} target="_blank">
            <ResultCard item={item} />
          </a>
        </div>
      );
    })}
  </div>;
}

export default ResultGrid;
