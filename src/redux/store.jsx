import { configureStore } from "@reduxjs/toolkit";

import loginReducer from "./slices/AuthSlice";
import UserReducer from "./slices/UserSlice";

const store = configureStore({
  reducer: {
    auth: loginReducer,
    user: UserReducer,
  },
});
export default store;
