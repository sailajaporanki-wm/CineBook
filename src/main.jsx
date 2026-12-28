
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { MantineProvider, createTheme } from "@mantine/core";
import "@mantine/core/styles.css";

import "./index.css";
import App from "./App.jsx";

const theme = createTheme({
  fontFamily: '"Inter", system-ui, "Segoe UI", Roboto, sans-serif',
});

// Default text colour for every Mantine component (and <body>) in dark mode.
const cssVariablesResolver = () => ({
  variables: {},
  light: {},
  dark: {
    "--mantine-color-text": "antiquewhite",
    "--mantine-color-dimmed": "antiquewhite",
  },
});

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <MantineProvider
      theme={theme}
      defaultColorScheme="dark"
      cssVariablesResolver={cssVariablesResolver}
    >
    <BrowserRouter>
      <App />
    </BrowserRouter>
    </MantineProvider>
  </StrictMode>
);
