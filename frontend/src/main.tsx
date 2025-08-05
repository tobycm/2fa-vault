import { scan } from "react-scan"; // must be imported before React and React DOM

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import "@mantine/core/styles.css";
import "@mantine/dropzone/styles.css";
import "@mantine/notifications/styles.css";
import "@mantine/nprogress/styles.css";

import "@fontsource/ubuntu-mono/400.css";
import "@fontsource/ubuntu-mono/700.css";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";

import App from "./App";

import { MantineProvider } from "@mantine/core";
import { Notifications } from "@mantine/notifications";
import "./style.css";

scan({
  enabled: true,
});

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: false,
    },
  },
});

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <MantineProvider theme={{ fontFamily: "Ubuntu Mono, monospace", scale: 1.2 }}>
      <Notifications />
      <QueryClientProvider client={queryClient}>
        <ReactQueryDevtools initialIsOpen={false} buttonPosition="top-left" />
        <App />
      </QueryClientProvider>
    </MantineProvider>
  </StrictMode>
);
