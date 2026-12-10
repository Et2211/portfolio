import { Download } from "lucide-react";

import type { CvDownloadBlock } from "@/types/blocks";

export const CvDownload = ({
  label = "Download CV",
  fileUrl,
}: CvDownloadBlock) => {
  if (!fileUrl) {
    return null;
  }

  return (
    <div className="flex justify-center md:justify-start">
      <a
        href={fileUrl}
        download
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-5 py-3 text-sm font-medium text-zinc-100 transition-colors hover:border-white/40"
      >
        <Download aria-hidden="true" size={16} />
        {label}
      </a>
    </div>
  );
};
