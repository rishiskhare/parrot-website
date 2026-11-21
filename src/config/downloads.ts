export type Platform = "mac" | "windows" | "linux" | "unknown";

export type ReleaseAsset = { name: string; browser_download_url: string };
export type ReleaseDownloads = ReturnType<typeof linksFromRelease>;

const RELEASE_TAG = /^v(\d+\.\d+\.\d+)$/;

// Keep these suffixes in sync with parrot/.github/workflows/notify-website.yml.
export const linksFromRelease = (tag: string, assets: ReleaseAsset[]) => {
  const version = RELEASE_TAG.exec(tag)?.[1];
  if (!version) throw new Error(`Unexpected release tag: ${tag}`);

  const url = (suffix: string) => {
    const name = `Parrot_${version}${suffix}`;
    const asset = assets.find((a) => a.name === name);
    if (!asset) throw new Error(`Release ${tag} is missing ${name}`);
    return asset.browser_download_url;
  };

  const mac = url("_aarch64.dmg");
  const windowsX64 = url("_x64-setup.exe");
  const windowsArm = url("_arm64-setup.exe");
  const linuxX64AppImage = url("_amd64.AppImage");
  const linuxX64Deb = url("_amd64.deb");
  const linuxArmAppImage = url("_aarch64.AppImage");
  const linuxArmDeb = url("_arm64.deb");

  const downloadLinks: Record<Platform, string> = {
    mac,
    windows: windowsX64,
    linux: linuxX64AppImage,
    unknown: "/download",
  };

  return {
    versionTag: tag,
    downloadLinks,
    platformDownloads: {
      mac: [{ href: mac, label: "Apple Silicon", extension: ".dmg" }],
      windowsX64: [{ href: windowsX64, label: "Installer", extension: ".exe" }],
      windowsArm: [{ href: windowsArm, label: "Installer", extension: ".exe" }],
      linuxX64: [
        { href: linuxX64AppImage, label: "Most Distros", extension: ".AppImage" },
        { href: linuxX64Deb, label: "Ubuntu/Debian", extension: ".deb" },
      ],
      linuxArm: [
        { href: linuxArmAppImage, label: "Most Distros", extension: ".AppImage" },
        { href: linuxArmDeb, label: "Ubuntu/Debian", extension: ".deb" },
      ],
    },
  };
};

export const detectPlatform = (): Platform => {
  if (typeof window === "undefined") return "unknown"; // safety for SSR
  const { userAgent, platform } = window.navigator;

  if (/Win/i.test(platform) || /Windows NT/i.test(userAgent)) return "windows";
  if (/Mac/i.test(platform) || /Mac OS X/i.test(userAgent)) return "mac";
  if (/Linux/i.test(platform)) return "linux";

  return "unknown";
};

export const friendlyName = (p: Platform) =>
  p === "unknown" ? "" : `for ${p}`;
