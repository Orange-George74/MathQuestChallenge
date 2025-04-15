import { createRoot } from "react-dom/client";
import { QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter } from "react-router-dom";
import { queryClient } from "./lib/queryClient";
import { BedrockPassportProvider } from "@bedrock_org/passport";
import App from "./App";
import "./index.css";
import "@fontsource/inter";
import "@bedrock_org/passport/dist/style.css";
import Router from "./Router";

createRoot(document.getElementById("root")!).render(
  <QueryClientProvider client={queryClient}>
    <BrowserRouter>
      <BedrockPassportProvider
        baseUrl="https://api.bedrockpassport.com"
        authCallbackUrl={window.location.origin + '/auth/callback'} // Dynamically set to current origin
        tenantId={import.meta.env.VITE_ORANGE_TENANT_ID || "orange-test"} // Use the Orange tenant ID from environment variables
      >
        <Router />
      </BedrockPassportProvider>
    </BrowserRouter>
  </QueryClientProvider>
);
