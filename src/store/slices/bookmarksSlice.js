import { createSlice } from "@reduxjs/toolkit";

/**
 * Bookmarks slice — saved jobs.
 * Persisted: a student's saves should survive a refresh.
 */
const bookmarksSlice = createSlice({
  name: "bookmarks",
  initialState: { jobIds: [] },
  reducers: {
    toggleBookmark(state, action) {
      const id = action.payload;
      if (state.jobIds.includes(id)) {
        state.jobIds = state.jobIds.filter((x) => x !== id);
      } else {
        state.jobIds.push(id);
      }
    },
    clearBookmarks(state) {
      state.jobIds = [];
    },
  },
});

export const { toggleBookmark, clearBookmarks } = bookmarksSlice.actions;
export const selectBookmarks = (s) => s.bookmarks.jobIds;
export const selectIsBookmarked = (jobId) => (s) =>
  s.bookmarks.jobIds.includes(jobId);
export default bookmarksSlice.reducer;
