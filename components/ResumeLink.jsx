"use client";

import { profile } from "../data/portfolioData";

// A link with both `download` and target="_blank" only downloads, so the link
// itself opens the PDF in a new tab and the click also starts a download.
export default function ResumeLink({ className, children }) {
  const startDownload = () => {
    const a = document.createElement("a");
    a.href = profile.resumeFile;
    a.download = profile.resumeFile.split("/").pop();
    document.body.appendChild(a);
    a.click();
    a.remove();
  };

  return (
    <a
      href={profile.resumeFile}
      target="_blank"
      rel="noopener noreferrer"
      onClick={startDownload}
      className={className}
    >
      {children}
    </a>
  );
}
