import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "surface-tint": "#292C7B",
        "inverse-primary": "#c0c1ff",
        "surface-container-lowest": "#ffffff",
        "tertiary-fixed-dim": "#c4c7ca",
        "on-tertiary-container": "#fbfdff",
        "on-background": "#181c20",
        "on-error": "#ffffff",
        "primary-fixed": "#e1e0ff",
        "primary-container": "#292C7B",
        "tertiary-fixed": "#e0e3e6",
        "on-secondary-fixed-variant": "#454748",
        error: "#ba1a1a",
        "on-surface": "#181c20",
        "on-primary-container": "#fffbff",
        background: "#f7f9ff",
        "primary-fixed-dim": "#c0c1ff",
        "on-primary": "#ffffff",
        "outline-variant": "#c7c5d3",
        "on-secondary-container": "#626566",
        "on-tertiary-fixed-variant": "#43474a",
        "on-tertiary-fixed": "#181c1e",
        "surface-container-high": "#e5e8ee",
        "secondary-container": "#e1e3e4",
        "tertiary-container": "#717578",
        outline: "#777682",
        "on-surface-variant": "#464651",
        surface: "#f7f9ff",
        "error-container": "#ffdad6",
        "secondary-fixed-dim": "#c5c7c8",
        primary: "#292C7B",
        "on-primary-fixed": "#0a0961",
        "inverse-surface": "#2d3135",
        "on-error-container": "#93000a",
        "surface-dim": "#d7dadf",
        "on-secondary-fixed": "#191c1d",
        "surface-bright": "#f7f9ff",
        tertiary: "#585c5f",
        "on-secondary": "#ffffff",
        "inverse-on-surface": "#eef1f6",
        "surface-container-highest": "#e0e3e8",
        "surface-container-low": "#f1f4f9",
        "on-tertiary": "#ffffff",
        "surface-container": "#ebeef3",
        "surface-variant": "#e0e3e8",
        secondary: "#5c5f60",
        "on-primary-fixed-variant": "#3a3e8d",
        "secondary-fixed": "#e1e3e4",
        "navy-accent": "#292C7B",
        "tertiary-accent": "#FFBF00"
      },
      borderRadius: {
        DEFAULT: "0.25rem",
        lg: "0.5rem",
        xl: "0.75rem",
        full: "9999px"
      },
      spacing: {
        "margin-mobile": "24px",
        unit: "8px",
        "section-padding": "128px",
        gutter: "32px",
        "margin-desktop": "64px",
        "container-max": "1200px"
      },
      fontFamily: {
        sans: ["Montserrat", "system-ui", "sans-serif"]
      },
      fontSize: {
        "headline-xl": ["48px", { lineHeight: "1.1", letterSpacing: "-0.02em", fontWeight: "300" }],
        "label-md": ["14px", { lineHeight: "1.0", letterSpacing: "0.05em", fontWeight: "500" }],
        "headline-md": ["24px", { lineHeight: "1.3", fontWeight: "500" }],
        "label-sm": ["12px", { lineHeight: "1.0", fontWeight: "500" }],
        "headline-lg-mobile": ["28px", { lineHeight: "1.2", fontWeight: "400" }],
        "body-lg": ["18px", { lineHeight: "1.6", fontWeight: "300" }],
        "body-md": ["16px", { lineHeight: "1.6", fontWeight: "400" }],
        "headline-lg": ["32px", { lineHeight: "1.2", letterSpacing: "-0.01em", fontWeight: "400" }]
      }
    }
  },
  plugins: []
};

export default config;
