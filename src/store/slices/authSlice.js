import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { DEMO_STUDENT, DEMO_ADMIN } from "@/data/mockData";

/**
 * Auth slice — current user + role + login/logout.
 *
 * Engineering: async login is a thunk that simulates a 600 ms network
 * round-trip. In production, replace the setTimeout with an axios call
 * and JWT cookie handling; the slice interface stays identical.
 */
export const login = createAsyncThunk(
  "auth/login",
  async ({ email, password, requestedRole }, { rejectWithValue }) => {
    await new Promise((r) => setTimeout(r, 600));
    if (requestedRole === "admin") {
      if (email !== DEMO_ADMIN.email) {
        return rejectWithValue("Admin email mismatch. Use divyansh@admin.com");
      }
      return { user: DEMO_ADMIN, role: "admin" };
    }
    return { user: DEMO_STUDENT, role: "student" };
  }
);

const initialState = {
  user: null,
  role: null,
  status: "idle", // idle | loading | succeeded | failed
  error: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout() {
      return initialState;
    },
    updateUser(state, action) {
      if (state.user) state.user = { ...state.user, ...action.payload };
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.user = action.payload.user;
        state.role = action.payload.role;
      })
      .addCase(login.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      });
  },
});

export const { logout, updateUser } = authSlice.actions;
export const selectUser = (s) => s.auth.user;
export const selectRole = (s) => s.auth.role;
export const selectIsAuthenticated = (s) => !!s.auth.user;
export const selectAuthStatus = (s) => s.auth.status;
export const selectAuthError = (s) => s.auth.error;
export default authSlice.reducer;
