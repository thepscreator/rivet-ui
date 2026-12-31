import React from "react";
import { createRoot } from "react-dom/client";
import { App } from "./main";
import { link, resolvePage, metadata } from "./routes";

const page = resolvePage(location.pathname, location.hash);
if (location.hash && page !== "Home" && link(page) !== location.pathname) {
  location.replace(link(page) + location.search);
} else {
  document.title = metadata(page).title;
  createRoot(document.getElementById("root")!).render(<App page={page} />);
  window.addEventListener("hashchange", () => {
    const next = resolvePage(location.pathname, location.hash);
    if (next !== page) location.replace(link(next) + location.search);
  });
}
