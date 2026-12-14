import React from "react";

export type TechLogoKey =
  | "react"
  | "javascript"
  | "typescript"
  | "htmlcss"
  | "redux"
  | "rest"
  | "chime"
  | "lighthouse"
  | "git"
  | "jira"
  | "cicd"
  | "wordpress";

export function TechLogo({
  name,
  className = "w-8 h-8",
}: {
  name: TechLogoKey;
  className?: string;
}) {
  switch (name) {
    case "react":
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <circle cx="16" cy="16" r="2.8" fill="#61DAFB" />
          <ellipse cx="16" cy="16" rx="13" ry="5" stroke="#61DAFB" strokeWidth="1.6" />
          <ellipse
            cx="16"
            cy="16"
            rx="13"
            ry="5"
            transform="rotate(60 16 16)"
            stroke="#61DAFB"
            strokeWidth="1.6"
          />
          <ellipse
            cx="16"
            cy="16"
            rx="13"
            ry="5"
            transform="rotate(120 16 16)"
            stroke="#61DAFB"
            strokeWidth="1.6"
          />
        </svg>
      );

    case "javascript":
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <rect x="2" y="2" width="28" height="28" rx="4" fill="#F7DF1E" />
          <path
            d="M18.3 22.8c.5.9 1.2 1.5 2.4 1.5 1 0 1.7-.5 1.7-1.2 0-.8-.7-1.1-1.8-1.6l-.6-.3c-1.8-.8-3-1.7-3-3.7 0-1.9 1.4-3.3 3.6-3.3 1.6 0 2.7.5 3.5 2l-1.9 1.2c-.4-.8-.9-1.1-1.6-1.1-.7 0-1.2.5-1.2 1.1 0 .8.5 1.1 1.6 1.5l.6.3c2.1.9 3.3 1.8 3.3 3.9 0 2.2-1.8 3.5-4.1 3.5-2.3 0-3.8-1.1-4.5-2.5l2-.9zm-8.6.2c.4.7.8 1.3 1.7 1.3.8 0 1.4-.3 1.4-1.6V14.4h2.5v8.4c0 2.5-1.5 3.7-3.7 3.7-2 0-3.1-1-3.7-2.2l1.8-1.3z"
            fill="#151312"
          />
        </svg>
      );

    case "typescript":
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <rect x="2" y="2" width="28" height="28" rx="4" fill="#3178C6" />
          <path
            d="M17.8 23.2v2.9c.5.2 1.1.4 1.7.5.7.1 1.4.2 2.1.2.7 0 1.4-.1 2-.2.6-.1 1.2-.4 1.7-.7.5-.3.9-.7 1.2-1.2.3-.5.4-1.1.4-1.9 0-.5-.1-1-.2-1.4a3.3 3.3 0 0 0-.7-1.1c-.3-.3-.7-.6-1.1-.8-.4-.2-.9-.5-1.5-.7l-1-.5-.8-.5c-.2-.2-.4-.3-.5-.5-.1-.2-.2-.4-.2-.6 0-.2.1-.4.2-.5.1-.2.3-.3.4-.4.2-.1.4-.2.7-.3h.9c.3 0 .5 0 .8.1.3 0 .6.1.8.2l.8.3.7.4v-2.8a5.8 5.8 0 0 0-1.5-.4c-.5-.1-1.2-.1-1.9-.1-.7 0-1.4.1-2 .2-.6.2-1.2.4-1.7.7-.5.3-.9.7-1.1 1.2-.3.5-.4 1.1-.4 1.8 0 .9.3 1.6.8 2.3.5.6 1.3 1.2 2.3 1.6l1.2.5c.4.2.7.3.9.5.3.2.5.4.6.6.1.2.2.4.2.7 0 .2 0 .4-.1.5-.1.2-.2.3-.4.4-.2.1-.4.2-.7.3h-1c-.6 0-1.3-.1-1.9-.3-.6-.2-1.2-.6-1.8-1zm-5-7.4h3.9v-2.5H6v2.5h3.8v11h3v-11z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case "htmlcss":
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path d="M4 3h24l-2.2 23.4L16 29l-9.8-2.6L4 3z" fill="#E34F26" />
          <path d="M16 5v22l7.9-2.1L25.7 5H16z" fill="#EF652A" />
          <path
            d="M16 11.4H9.9l.4 4.1H16v-2.1h-3.4l-.2-2H16v-2.1zm0 8.5-.1.1-2.8-.7-.2-2H10.8l.3 3.7 4.9 1.4.1-.1v-2.4z"
            fill="#EBEBEB"
          />
          <path
            d="M16 11.4v2.1h3.3l-.3 2.9H16v2.1h2.8l-.3 2.8-2.5.7v2.4l4.6-1.3.8-9.7H16z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case "redux":
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <circle cx="11" cy="21" r="2.2" fill="#9F7AEA" />
          <circle cx="21.5" cy="21" r="2.2" fill="#9F7AEA" />
          <circle cx="16" cy="10.5" r="2.2" fill="#9F7AEA" />
          <path
            d="M21 14.5c2.8 1.5 4.8 4.4 4 7.5-.7 2.8-3.6 4.4-6.9 4.3-3.1-.1-6.2-1.9-7.9-4.5"
            stroke="#9F7AEA"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M13 21.5c-3.2-.5-6.2-2.8-6.4-6-.2-3 2.3-5.7 5.6-6.5 3.1-.8 6.8.1 9.2 2.4"
            stroke="#9F7AEA"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M17.2 12.2c1.7-2.6 5.1-3.9 7.8-2.3 2.5 1.5 3.3 4.8 2 7.8-1.2 2.8-4 5.2-7.3 5.8"
            stroke="#9F7AEA"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      );

    case "rest":
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path
            d="M11 8L4 16l7 8M21 8l7 8-7 8"
            stroke="#C5FF41"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="16" cy="16" r="2.5" fill="#F46C38" />
          <path d="M18.5 7.5l-5 17" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );

    case "chime":
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <rect
            x="3"
            y="7"
            width="18"
            height="18"
            rx="4"
            fill="#FF9900"
            fillOpacity="0.18"
            stroke="#FF9900"
            strokeWidth="1.8"
          />
          <path
            d="M21 13l8-4.5v15L21 19v-6z"
            fill="#FF9900"
            fillOpacity="0.25"
            stroke="#FF9900"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <circle cx="12" cy="16" r="3" fill="#FF9900" />
        </svg>
      );

    case "lighthouse":
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <circle
            cx="16"
            cy="16"
            r="12"
            stroke="#C5FF41"
            strokeWidth="2.2"
            strokeDasharray="56 20"
            strokeLinecap="round"
          />
          <path
            d="M16 9l3.5 14h-7L16 9z"
            fill="#F46C38"
          />
          <path d="M13 15h6" stroke="#151312" strokeWidth="1.8" />
          <circle cx="16" cy="7.5" r="1.5" fill="#C5FF41" />
        </svg>
      );

    case "git":
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path
            d="M16 3L29 16 16 29 3 16 16 3z"
            fill="#F05032"
            fillOpacity="0.18"
            stroke="#F05032"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <circle cx="12.5" cy="11.5" r="2" fill="#F05032" />
          <circle cx="12.5" cy="20.5" r="2" fill="#F05032" />
          <circle cx="20" cy="16" r="2" fill="#F05032" />
          <path
            d="M12.5 13.5v5M14.2 12.5l4.2 2.4"
            stroke="#F05032"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      );

    case "jira":
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path d="M27.5 4.5H15.8c0 3.2 2.6 5.8 5.8 5.8h2.4v2.3c0 3.2 2.6 5.8 5.8 5.8V6.8c0-1.3-1-2.3-2.3-2.3z" fill="#2684FF" />
          <path
            d="M21.8 10.3H10.1c0 3.2 2.6 5.8 5.8 5.8h2.4v2.3c0 3.2 2.6 5.8 5.8 5.8V12.6c0-1.3-1-2.3-2.3-2.3z"
            fill="#4C9AFF"
          />
          <path
            d="M16.1 16.1H4.5c0 3.2 2.6 5.8 5.8 5.8h2.3v2.3c0 3.2 2.6 5.8 5.8 5.8V18.4c0-1.3-1-2.3-2.3-2.3z"
            fill="#FF6C37"
          />
        </svg>
      );

    case "cicd":
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path
            d="M16 4v4M16 24v4M4 16h4M24 16h4M7.5 7.5l2.8 2.8M21.7 21.7l2.8 2.8M24.5 7.5l-2.8 2.8M10.3 21.7l-2.8 2.8"
            stroke="#38BDF8"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="16" cy="16" r="6" stroke="#38BDF8" strokeWidth="2" fill="#38BDF8" fillOpacity="0.16" />
          <path
            d="M13.8 16l1.5 1.5 3-3"
            stroke="#FFFFFF"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "wordpress":
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <circle cx="16" cy="16" r="12.5" stroke="#3B82F6" strokeWidth="1.8" fill="#3B82F6" fillOpacity="0.15" />
          <path
            d="M7.5 11.5h3.2l2.6 8.2 2.4-6.8-1-1.4h3l2.5 8.2 2.2-6.8c-.4-1-.9-1.8-.9-2.5 0-.9.7-1.6 1.6-1.6.1 0 .2 0 .3.1"
            stroke="#60A5FA"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}
