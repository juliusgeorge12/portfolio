import { profile } from "../../data/portfolio.js";

function getEmbedUrl(videoUrl) {
  if (!videoUrl) {
    return null;
  }

  let url;
  try {
    url = new URL(videoUrl);
  } catch {
    return { error: "Add a valid YouTube or Loom video link in portfolio.js." };
  }

  const host = url.hostname.replace(/^www\./, "");
  let videoId;

  if (host === "youtu.be") {
    videoId = url.pathname.slice(1).split("/")[0];
  } else if (
    host === "youtube.com" ||
    host === "m.youtube.com" ||
    host === "youtube-nocookie.com"
  ) {
    videoId =
      url.pathname === "/watch"
        ? url.searchParams.get("v")
        : url.pathname.split("/").filter(Boolean).pop();
  }

  if (videoId && /^[\w-]{11}$/.test(videoId)) {
    const params = new URLSearchParams({
      autoplay: "1",
      mute: "1",
      playsinline: "1",
      rel: "0",
    });

    return {
      src: `https://www.youtube-nocookie.com/embed/${videoId}?${params}`,
    };
  }

  if (host === "loom.com" || host.endsWith(".loom.com")) {
    const segments = url.pathname.split("/").filter(Boolean);
    const shareIndex = segments.findIndex(
      (segment) => segment === "share" || segment === "embed",
    );
    const loomId = shareIndex >= 0 ? segments[shareIndex + 1] : null;

    if (loomId && /^[\w-]+$/.test(loomId)) {
      const params = new URLSearchParams({
        autoplay: "1",
        muted: "1",
        hide_owner: "true",
        hide_share: "true",
      });

      return { src: `https://www.loom.com/embed/${loomId}?${params}` };
    }
  }

  return {
    error: "This link is not recognized. Use a YouTube or Loom video link.",
  };
}

export default function IntroVideo() {
  const video = getEmbedUrl(profile.introVideoUrl);

  return (
    <figure className="intro-video">
      {video?.src ? (
        <iframe
          allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
          allowFullScreen
          className="intro-video-frame"
          loading="eager"
          referrerPolicy="strict-origin-when-cross-origin"
          src={video.src}
          title={`Introduction video from ${profile.name}`}
        />
      ) : (
        <div
          aria-label="Video introduction preview"
          className="intro-video-preview"
          role="img"
        >
          <div className="intro-video-orbit intro-video-orbit-one" />
          <div className="intro-video-orbit intro-video-orbit-two" />
          <div className="intro-video-content">
            <span className="intro-video-monogram">{profile.initials}</span>
            <span className="intro-video-caption">A QUICK INTRODUCTION</span>
            <span className="intro-video-name">{profile.name}</span>
          </div>
        </div>
      )}
      <figcaption className="intro-video-caption-row">
        <span>
          {video?.src ? "Introduction video" : "Video introduction"}
          {video?.src && (
            <span className="intro-video-muted"> · autoplay muted</span>
          )}
        </span>
        {!video?.src && (
          <span className="intro-video-setup" role={video?.error ? "alert" : undefined}>
            {video?.error || "Add a YouTube or Loom link to enable playback"}
          </span>
        )}
      </figcaption>
    </figure>
  );
}
