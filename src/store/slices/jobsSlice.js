import { createSlice } from "@reduxjs/toolkit";
import { JOBS } from "@/data/mockData";

const jobsSlice = createSlice({
  name: "jobs",
  initialState: { items: JOBS },
  reducers: {
    addJob(state, action) {
      state.items.unshift(action.payload);
    },
    removeJob(state, action) {
      state.items = state.items.filter((j) => j.id !== action.payload);
    },
  },
});

export const { addJob, removeJob } = jobsSlice.actions;
export const selectJobs = (s) => s.jobs.items;
export default jobsSlice.reducer;
