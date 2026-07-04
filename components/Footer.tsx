export default function Footer() {
  return (
    <footer className="border-t border-neutral-900">
      <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-3 px-5 py-8 font-mono text-xs text-neutral-600 sm:flex-row sm:items-center">
        <span>
          Built by{" "}
          <a
            href="https://himanshu-portfolio-website-sr22.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="text-neutral-400 underline-offset-4 transition-colors hover:text-sky-400 hover:underline"
          >
            Himanshu Pandey
          </a>{" "}
          — open-source, zero-login.
        </span>
        <span className="flex items-center gap-4">
          <a
            href="https://github.com/Himancer"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-sky-400"
          >
            GitHub
          </a>
          <a
            href="https://linkedin.com/in/himanshu-pandey-ai"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-sky-400"
          >
            LinkedIn
          </a>
          <a
            href="https://himanshu-portfolio-website-sr22.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-sky-400"
          >
            Portfolio
          </a>
        </span>
      </div>
    </footer>
  );
}
