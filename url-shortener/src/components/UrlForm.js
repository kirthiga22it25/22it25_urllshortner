// src/components/UrlForm.jsx
import React, { useState } from "react";

export default function UrlForm({ addUrl }) {
  const [originalUrl, setOriginalUrl] = useState("");
  const [customCode, setCustomCode] = useState("");
  const [validity, setValidity] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    addUrl(originalUrl, customCode, validity);
    setOriginalUrl("");
    setCustomCode("");
    setValidity("");
  };

  return (
    <form onSubmit={handleSubmit} className="mb-4">
      <input
        type="text"
        placeholder="Enter URL"
        value={originalUrl}
        onChange={(e) => setOriginalUrl(e.target.value)}
        required
        className="border p-2 m-2"
      />
      <input
        type="text"
        placeholder="Custom Code (optional)"
        value={customCode}
        onChange={(e) => setCustomCode(e.target.value)}
        className="border p-2 m-2"
      />
      <input
        type="number"
        placeholder="Validity (minutes, default 30)"
        value={validity}
        onChange={(e) => setValidity(e.target.value)}
        className="border p-2 m-2"
      />
      <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">
        Shorten
      </button>
    </form>
  );
}
