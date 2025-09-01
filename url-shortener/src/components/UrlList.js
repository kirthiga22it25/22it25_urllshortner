// src/components/UrlList.jsx
import React from "react";

export default function UrlList({ urls }) {
  return (
    <div>
      <h2 className="text-lg font-bold mb-2">Shortened URLs</h2>
      <ul>
        {urls.map((url, index) => (
          <li key={index} className="mb-2">
            <a href={url.shortUrl} target="_blank" rel="noreferrer" className="text-blue-600 underline">
              {url.shortUrl}
            </a>
            {" "} (expires in {url.expiry} mins)
          </li>
        ))}
      </ul>
    </div>
  );
}
