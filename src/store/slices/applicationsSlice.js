import { createSlice } from "@reduxjs/toolkit";
import { INITIAL_APPLICATIONS } from "@/data/mockData";

const applicationsSlice = createSlice({
  name: "applications",
  initialState: { items: INITIAL_APPLICATIONS },
  reducers: {
    applyToJob: {
      reducer(state, action) {
        if (state.items.some((a) => a.jobId === action.payload.jobId)) return;
        state.items.push(action.payload);
      },
      prepare(job) {
        return {
          payload: {
            id: `ap${Date.now()}`,
            jobId: job.id,
            companyId: job.companyId,
            currentStage: "applied",
            appliedAt: new Date().toISOString().slice(0, 10),
          },
        };
      },
    },
    advanceStage(state, action) {
      const app = state.items.find((a) => a.id === action.payload.id);
      if (app) app.currentStage = action.payload.stage;
    },
    withdraw(state, action) {
      state.items = state.items.filter((a) => a.id !== action.payload);
    },
  },
});

export const { applyToJob, advanceStage, withdraw } = applicationsSlice.actions;

export const selectApplications = (s) => s.applications.items;
export const selectHasAppliedTo = (jobId) => (s) =>
  s.applications.items.some((a) => a.jobId === jobId);
export const selectApplicationFor = (jobId) => (s) =>
  s.applications.items.find((a) => a.jobId === jobId) || null;

export default applicationsSlice.reducer;
