import { profile } from "../../data/portfolio.js";
import ArrowIcon from "../icons/ArrowIcon.jsx";

export default function ResumeButton({ className = "" }) {
  return (
    <a
      className={`button-primary ${className}`}
      download={`${profile.name.replaceAll(" ", "-")}-Resume.pdf`}
      href={profile.resumeUrl}
    >
      Download resume
      <ArrowIcon className="h-[18px] w-[18px]" />
    </a>
  );
}
