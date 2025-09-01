// src/components/RedirectHandler.jsx
import React, { useEffect } from "react";
import { useParams } from "react-router-dom";
import { Log } from "../middleware/logger";

export default function RedirectHandler({ urls }) {
  const { code } = useParams();

  useEffect(() => {
    const urlObj = urls.find((u) => u.shortUrl.endsWith(code));
    if (urlObj) {
      Log("frontend", "info", "redirect", `Redirecting to ${urlObj.originalUrl}`);
      window.location.href = urlObj.originalUrl;
    } else {
      Log("frontend", "error", "redirect", `Shortcode not found: ${code}`);
    }
  }, [code, urls]);

  return <p>Redirecting...</p>;
}
