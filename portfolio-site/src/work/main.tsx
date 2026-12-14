import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Analytics } from "@vercel/analytics/react";
import Work from "./Work";
import "./work.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Work />
    <Analytics />
  </StrictMode>,
);
