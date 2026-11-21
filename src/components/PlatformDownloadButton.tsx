import { useEffect, useState } from "react";
import {
  detectPlatform,
  friendlyName,
  type Platform,
} from "../config/downloads";

const PlatformDownloadButton = ({
  downloadLinks,
}: {
  downloadLinks: Record<Platform, string>;
}) => {
  const [platform, setPlatform] = useState<Platform>("unknown");

  useEffect(() => {
    setPlatform(detectPlatform());
  }, []);

  return (
    <a
      href={downloadLinks[platform]}
      className="text-base sm:text-xl px-6 py-4 rounded-lg bg-handy-pink !text-handy-dark-pink hover:bg-handy-light-pink"
      aria-label={`Download Parrot ${platform === "unknown" ? "for your operating system" : `for ${platform}`}`}
      role="button"
    >
      {`download parrot ${friendlyName(platform)}`}
    </a>
  );
};

export default PlatformDownloadButton;
