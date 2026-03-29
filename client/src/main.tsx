import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Toaster } from "sonner";
import App from "./App";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
    <Toaster
      theme="dark"
      position="top-center"
      toastOptions={{
        classNames: {
          toast:
            "glass-panel border-white/10 bg-slate-900/95 text-slate-100 shadow-xl",
          title: "text-slate-100 font-medium",
          description: "text-slate-400",
        },
      }}
    />
  </StrictMode>
);
