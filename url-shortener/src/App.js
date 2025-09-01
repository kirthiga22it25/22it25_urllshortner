// src/App.jsx
import React, { useState } from "react";
import UrlForm from "./components/UrlForm";
import UrlList from "./components/UrlList";
import { Log } from "./middleware/logger";

export default function App() {
  const [urls, setUrls] = useState([]);

  const addUrl = (originalUrl, customCode, validity) => {
    try {
      // default validity 30 mins if not provided
      const expiry = validity ? parseInt(validity) : 30;
      const shortCode = customCode || Math.random().toString(36).substr(2, 6);

      const newUrl = {
        originalUrl,
        shortUrl: `${window.location.origin}/${shortCode}`,
        expiry,
      };

      setUrls((prev) => [...prev, newUrl]);

      Log("frontend", "info", "url-shortener", `URL shortened: ${originalUrl} -> ${shortCode}`);
    } catch (err) {
      Log("frontend", "error", "url-shortener", `Failed to shorten URL: ${err.message}`);
    }
  };

  return (
    <div className="p-6 text-center">
      <h1 className="text-2xl font-bold mb-4">React URL Shortener</h1>
      <UrlForm addUrl={addUrl} />
      <UrlList urls={urls} />
    </div>
  );
}
