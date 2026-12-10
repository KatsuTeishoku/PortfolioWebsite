import { site } from "@/content/site";

export function ResumeLink({
  className = "",
  label = "View résumé",
}: {
  className?: string;
  label?: string;
}) {
  return (
    <a
      href={site.resume.href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      <svg
        viewBox="0 0 24 24"
        className="size-4 shrink-0"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
      >
        <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5Z" />
        <path d="M14 3v5h5M9 13h6M9 17h6" />
      </svg>
      {label}
      <span className="sr-only"> (PDF, opens in a new tab)</span>
    </a>
  );
}
