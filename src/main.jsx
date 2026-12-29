
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import {
  MantineProvider,
  createTheme,
  Button,
  Modal,
  NumberInput,
  TextInput,
} from "@mantine/core";
import "@mantine/core/styles.css";

import "./index.css";
import App from "./App.jsx";

const theme = createTheme({
  fontFamily: '"Inter", system-ui, "Segoe UI", Roboto, sans-serif',
  // CineBook accent red (#f43f5e at shade 6), used as Mantine's primary colour.
  colors: {
    cine: [
      "#fff1f2",
      "#ffe4e6",
      "#fecdd3",
      "#fda4af",
      "#fb7185",
      "#f85a72",
      "#f43f5e",
      "#e11d48",
      "#be123c",
      "#9f1239",
    ],
  },
  primaryColor: "cine",
  primaryShade: 6,
  defaultRadius: "md",
  components: {
    Modal: Modal.extend({
      defaultProps: {
        centered: true,
        radius: "lg",
        overlayProps: { backgroundOpacity: 0.65, blur: 4 },
      },
    }),
    TextInput: TextInput.extend({ defaultProps: { size: "md" } }),
    NumberInput: NumberInput.extend({ defaultProps: { size: "md" } }),
    Button: Button.extend({
      defaultProps: { radius: "md" },
      styles: { root: { fontWeight: 600 } },
    }),
  },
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
