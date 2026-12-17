import { social } from "../../content/site";

const socialIcons: Record<string, string> = {
  Facebook: "M13.5 22v-8.5h2.9l.5-3.4h-3.4V8c0-1 .4-1.7 1.8-1.7H17V3.2c-.3 0-1.3-.2-2.4-.2-2.6 0-4.3 1.6-4.3 4.4v2.7H7.4v3.4h2.9V22z",
  Twitter: "M22 5.9c-.7.3-1.5.6-2.4.7a4.1 4.1 0 0 0 1.8-2.3c-.8.5-1.7.8-2.6 1a4.1 4.1 0 0 0-7 3.8A11.7 11.7 0 0 1 3.4 4.8a4.1 4.1 0 0 0 1.3 5.5c-.7 0-1.3-.2-1.9-.5a4.1 4.1 0 0 0 3.3 4.1c-.6.2-1.2.2-1.8.1a4.1 4.1 0 0 0 3.8 2.8A8.3 8.3 0 0 1 2 18.5a11.7 11.7 0 0 0 6.3 1.8c7.5 0 11.7-6.3 11.7-11.7v-.5c.8-.6 1.5-1.3 2-2.2z",
  Instagram: "M7.500 2h9A5.500 5.500 0 0 1 22 7.500v9a5.500 5.500 0 0 1-5.500 5.500h-9A5.500 5.500 0 0 1 2 16.500v-9A5.500 5.500 0 0 1 7.500 2zm0 2A3.500 3.500 0 0 0 4 7.500v9A3.500 3.500 0 0 0 7.500 20h9a3.500 3.500 0 0 0 3.500-3.500v-9A3.500 3.500 0 0 0 16.500 4zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM17.300 5.400a1.300 1.300 0 1 1 0 2.600 1.300 1.300 0 0 1 0-2.600z",
  LinkedIn: "M5 2.8a2.1 2.1 0 1 1 0 4.2 2.1 2.1 0 0 1 0-4.2zM3.2 8.8h3.6V21H3.2zM9.3 8.8h3.4v1.7c.5-.9 1.7-2 3.6-2 3.6 0 4.3 2.4 4.3 5.5v7H17v-6.200c0-1.500 0-3.300-2-3.300s-2.200 1.600-2.200 3.200V21H9.300z",
};

// Used by the footer and the phone menu. A page without an address shows its icon but does not link.
export function SocialLinks({ className = "" }: { className?: string }) {
  return (
    <ul className={`social-links ${className}`}>
      {social.map(({ name, href }) => {
        const icon = (
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d={socialIcons[name]} />
          </svg>
        );
        return (
          <li key={name}>
            {href ? (
              <a href={href} aria-label={name} target="_blank" rel="noreferrer">{icon}</a>
            ) : (
              <span role="img" aria-label={name}>{icon}</span>
            )}
          </li>
        );
      })}
    </ul>
  );
}
