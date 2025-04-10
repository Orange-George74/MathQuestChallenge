import { createRoot } from "react-dom/client";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./lib/queryClient";
import App from "./App";
import DirectShapeSnap from "./DirectShapeSnap"; // Import the direct test component
import "./index.css";
import "@fontsource/inter";

// Toggle between the full app and the direct ShapeSnap test
// Set to true to test ShapeSnap directly, false to use the full app
const DIRECT_SHAPE_SNAP_TEST = true;

createRoot(document.getElementById("root")!).render(
  <QueryClientProvider client={queryClient}>
    {DIRECT_SHAPE_SNAP_TEST ? <DirectShapeSnap /> : <App />}
  </QueryClientProvider>
);
