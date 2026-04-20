"use client";

import { useRef } from "react";
import { Provider } from "react-redux";
import makeStore from "./index";

/**
 * Creates a per-request Redux store instance and provides it to the component
 * tree. Using a ref ensures the same store is reused across React re-renders
 * without creating a singleton at module level (required for Next.js App Router).
 */
export default function StoreProvider({ children }) {
  const storeRef = useRef(null);

  if (!storeRef.current) {
    storeRef.current = makeStore();
  }

  return <Provider store={storeRef.current}>{children}</Provider>;
}
