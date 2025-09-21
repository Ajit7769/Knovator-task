import { useSelector } from "react-redux";
import { createSelector } from "reselect";
import { RootState } from "../store";

// Create memoized selector
const selectPosterReducers = createSelector(
  (state: RootState) => state?.combinedReducer,
  (combinedReducer) => ({
    ...combinedReducer?.dashboardReducer,
    dashboard : combinedReducer?.dashboardReducer,
  })
);

export const usePosterReducers = () => {
  return useSelector(selectPosterReducers);
};
