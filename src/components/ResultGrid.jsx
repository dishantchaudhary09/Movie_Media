import ResultCard from "./ResultCard";
import { useEffect } from "react";
import { fetchPhoto, fetchVideos } from "../api/MediaApi";
import {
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
            url: item.links.html,
          }));
        }
        if (activeTab == "videos") {
          let res = await fetchVideos(query);
          data = res.videos.map((item) => {
            const videoFile = item.video_files?.find((file) => file.quality === "sd") || item.video_files?.[0];
            return {
              id: item.id,
              type: "video",
              title: item.user?.name || item.user?.url || "Video",
              thumbnail: item.image,
              src: videoFile?.link || videoFile?.file || "",
              url: item.url || item.video_files?.[0]?.link || "",
            };
          });
        }
        dispatch(setLoading(false));
        dispatch(setresults(data));
      } catch (error) {
        dispatch(setError(error.message));
      }
    };
    getData();
  }, [query, activeTab, dispatch]);
  if (error)
    return (
      <div className="py-12 text-center text-red-400">
        Failed to load results.
      </div>
    );
  if (loading)
    return (
      <div className="py-12 text-center text-slate-300 shimmer">
        Loading results...
      </div>
    );

  return (
    <div className="w-full">
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
        {results.map((item, idx) => (
          <a
            key={item.id || idx}
            href={item.url}
            target="_blank"
            rel="noreferrer"
          >
            <ResultCard item={item} />
          </a>
        ))}
      </div>
    </div>
  );
}

export default ResultGrid;
