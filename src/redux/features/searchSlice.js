import { createSlice } from "@reduxjs/toolkit";

const SearchSlice = createSlice({
  name: "search",
  initialState: {
    query: "",
    activeTab: "photos",
    results: [],
    loading: false,
    error: null,
  },
  reducers: {
    setQuery(state, action) {
      state.query = action.payload;
    },
    setactiveTab(state, action) {
      state.activeTab = action.payload;
    },
    setresults(state, action) {
      state.results = action.payload;
    },
    setLoading(state, action) {
        state.loading = action.payload;
        state.error = null;
    },
    setError(state, action) {
      state.error = action.payload;
      state.loading = false;
    },
    clearResults(state) {
      state.results = [];
    },
  },
});

export const { setQuery, setactiveTab, setError, setLoading, setresults } =
  SearchSlice.actions;
export default SearchSlice.reducer;
