"use client";

import { Toaster as Sonner } from "sonner";

const Toaster = (props) => (
  <Sonner
    theme="light"
    className="toaster group"
    style={{
      "--normal-bg": "#ffffff",
      "--normal-text": "#191716",
      "--normal-border": "#e2e8e4",
    }}
    {...props}
  />
);

export { Toaster };
