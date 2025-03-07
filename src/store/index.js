import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import { immer } from 'zustand/middleware/immer';
import createErrorSlice from './error-slice';
import createUserSlice from './user-slice';
import createTripSlice from './trip-slice';
import createFlightSlice from './flight-slice';

const useStore = create(
  devtools(
    immer((...args) => ({
      errorSlice: createErrorSlice(...args),
      userSlice: createUserSlice(...args),
      tripSlice: createTripSlice(...args),
      flightSlice: createFlightSlice(...args),
    })),
  ),
);
export default useStore;
