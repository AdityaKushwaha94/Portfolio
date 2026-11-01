const base = { width: 18, height: 18, "aria-hidden": true };

export const GitHubIcon = (props) => (
  <svg {...base} viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M12 .5C5.65.5.5 5.65.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
  </svg>
);

export const LinkedInIcon = (props) => (
  <svg {...base} viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
  </svg>
);

export const LeetCodeIcon = (props) => (
  <svg {...base} viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M13.48 0a1.37 1.37 0 0 0-.96.44L7.12 6.21l-2.86 3.06a5.4 5.4 0 0 0-1.38 2.4 5.5 5.5 0 0 0 0 2.65 5.4 5.4 0 0 0 1.38 2.4l4.32 4.37c2.1 2.1 5.53 2.1 7.64 0l2.6-2.63a1.38 1.38 0 0 0-1.96-1.94l-2.6 2.63a2.62 2.62 0 0 1-3.72 0l-4.32-4.37a2.66 2.66 0 0 1 0-3.78l2.86-3.06 5.39-5.77A1.38 1.38 0 0 0 13.48 0Zm-2.87 13.38a1.38 1.38 0 0 0 0 2.75h9.6a1.38 1.38 0 1 0 0-2.75h-9.6Z" />
  </svg>
);

const Stroke = ({ children, ...props }) => (
  <svg {...base} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    {children}
  </svg>
);

export const MailIcon = (props) => (
  <Stroke {...props}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m3 7 9 6 9-6" />
  </Stroke>
);

export const DownloadIcon = (props) => (
  <Stroke {...props}>
    <path d="M12 3v12" />
    <path d="m7 10 5 5 5-5" />
    <path d="M5 21h14" />
  </Stroke>
);

export const ArrowUpRightIcon = (props) => (
  <Stroke {...props}>
    <path d="M7 17 17 7" />
    <path d="M8 7h9v9" />
  </Stroke>
);

export const PinIcon = (props) => (
  <Stroke {...props}>
    <path d="M12 21s-7-6.1-7-11.5a7 7 0 0 1 14 0C19 14.9 12 21 12 21Z" />
    <circle cx="12" cy="9.5" r="2.5" />
  </Stroke>
);
