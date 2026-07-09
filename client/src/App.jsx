// App.jsx
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import HomePage from "./pages/HomePage";
import RoadmapForm from "./components/RoadmapForm";
import RoadmapResult from "./pages/RoadmapResult";
import { useEffect } from "react";

function useFaviconOnRouteChange() {
  const location = useLocation();

  useEffect(() => {
    const faviconUrl = "/favicon.png";

    // Update favicon (some browsers cache aggressively in SPAs)
    const ensureLink = (rel, type, href) => {
      let el = document.querySelector(`link[rel="${rel}"]`);
      if (!el) {
        el = document.createElement("link");
        el.setAttribute("rel", rel);
        document.head.appendChild(el);
      }
      if (type) el.setAttribute("type", type);

      // Bust cache to force refresh on route change
      el.setAttribute("href", `${href}?v=${Date.now()}`);
    };

    ensureLink("icon", "image/png", faviconUrl);

    // Apple touch icon (harmless if unused)
    let appleEl = document.querySelector('link[rel="apple-touch-icon"]');
    if (!appleEl) {
      appleEl = document.createElement("link");
      appleEl.setAttribute("rel", "apple-touch-icon");
      document.head.appendChild(appleEl);
    }
    appleEl.setAttribute("href", `${faviconUrl}?v=${Date.now()}`);

    // Optional: manifest support
    let manifestEl = document.querySelector('link[rel="manifest"]');
    if (!manifestEl) {
      manifestEl = document.createElement("link");
      manifestEl.setAttribute("rel", "manifest");
      document.head.appendChild(manifestEl);
    }
    // If you add manifest.json later, replace this with real path.
    manifestEl.setAttribute("href", `/manifest.json?v=${Date.now()}`);
  }, [location.pathname]);
}

function RoutesWithFavicon() {
  useFaviconOnRouteChange();

  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/roadmap" element={<RoadmapForm />} />
      <Route path="/roadmap/result" element={<RoadmapResult />} />
    </Routes>
  );
}

function App() {
  return (
    <BrowserRouter>
      <RoutesWithFavicon />
    </BrowserRouter>
  );
}

export default App;



