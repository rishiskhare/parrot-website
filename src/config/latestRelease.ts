import {
  linksFromRelease,
  type ReleaseAsset,
  type ReleaseDownloads,
} from "./downloads";

const LATEST_RELEASE_URL =
  "https://api.github.com/repos/rishiskhare/parrot/releases/latest";
const ATTEMPTS = 3;

type GitHubRelease = { tag_name: string; assets: ReleaseAsset[] };

const fetchLatestRelease = async (): Promise<GitHubRelease> => {
  for (let attempt = 1; ; attempt++) {
    try {
      const response = await fetch(LATEST_RELEASE_URL, {
        headers: {
          Accept: "application/vnd.github+json",
          "User-Agent": "parrot-website",
          "X-GitHub-Api-Version": "2026-03-10",
        },
        signal: AbortSignal.timeout(20_000),
      });
      if (!response.ok) throw new Error(`GitHub responded ${response.status}`);
      return (await response.json()) as GitHubRelease;
    } catch (error) {
      if (attempt === ATTEMPTS) {
        throw new Error("Could not fetch the latest Parrot release", {
          cause: error,
        });
      }
      await new Promise((resolve) => setTimeout(resolve, 2000 * attempt));
    }
  }
};

// One request per build. A failed request is not cached, so `astro dev` retries on reload.
let latest: Promise<ReleaseDownloads> | undefined;

export const getLatestDownloads = (): Promise<ReleaseDownloads> =>
  (latest ??= fetchLatestRelease()
    .then((release) => linksFromRelease(release.tag_name, release.assets))
    .catch((error: unknown) => {
      latest = undefined;
      throw error;
    }));
