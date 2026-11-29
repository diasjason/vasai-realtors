type Props = {
    size?: number;
};
export function Instagram({ size = 20 }: Props) { return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8" fill="currentColor"/></svg>; }
export function Facebook({ size = 20 }: Props) { return <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor"><path d="M14.3 21v-8h2.7l.4-3.1h-3.1v-2c0-.9.3-1.5 1.6-1.5h1.7V3.6c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.1H8V13h2.9v8z"/></svg>; }
export function Linkedin({ size = 20 }: Props) { return <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor"><path d="M5 3a2 2 0 1 0 0 4 2 2 0 0 0 0-4ZM3.3 9H7v12H3.3V9Zm6 0H13v1.6c.6-1 1.6-1.9 3.4-1.9 3.6 0 4.3 2.4 4.3 5.5V21H17v-6c0-1.4 0-3.2-2-3.2s-2.3 1.5-2.3 3.1V21H9.3V9Z"/></svg>; }
export function Youtube({ size = 20 }: Props) { return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><rect x="2" y="5" width="20" height="14" rx="4"/><path d="m10 9 6 3-6 3V9Z" fill="currentColor" stroke="none"/></svg>; }
