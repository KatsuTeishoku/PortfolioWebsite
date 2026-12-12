import { siGithub } from "simple-icons";
import { site } from "@/content/site";

export function GitHubLink({
  className = "",
  label = "GitHub",
}: {
  className?: string;
  label?: string;
}) {
  return (
    <a
      href={site.github.href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      aria-label={label ? undefined : "GitHub profile (opens in a new tab)"}
      title={label ? undefined : "GitHub"}
    >
      <svg viewBox="0 0 24 24" className="size-4 shrink-0" fill="currentColor" aria-hidden>
        <path d={siGithub.path} />
      </svg>
      {label}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
