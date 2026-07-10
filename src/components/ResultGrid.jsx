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

        let data = [];

        if (activeTab === "photos") {
          const res = await fetchPhoto(query);

          data = res.results.map((item) => ({
            id: item.id,
            type: "photo",
            title: item.alt_description,
            thumbnail: item.urls.small,
            src: item.urls.small,
            url: item.links.html,
          }));
        }

        if (activeTab === "videos") {
          const res = await fetchVideos(query);

          data = res.videos.map((item) => {
            const videoFile =
              item.video_files?.find((file) => file.quality === "sd") ||
              item.video_files?.[0];

            return {
              id: item.id,
              type: "video",
              title: item.user?.name || "Video",
              thumbnail: item.image,
              src: videoFile?.link || "",
              url: item.url || "",
            };
          });
        }

        dispatch(setresults(data));
        dispatch(setLoading(false));
      } catch (error) {
        dispatch(setLoading(false));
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

  if (!results.length)
    return (
      <div className="py-12 text-center text-slate-400">No results found</div>
    );

  return (
    <div className="w-full">
      <div
        className="
        grid
        grid-cols-1
        xs:grid-cols-2
        sm:grid-cols-2
        md:grid-cols-3
        lg:grid-cols-4
        xl:grid-cols-5
        gap-4
        sm:gap-6
        "
      >
        {results.map((item, idx) => (
          <ResultCard key={item.id || idx} item={item} />
        ))}
      </div>
    </div>
  );
}

export default ResultGrid;
