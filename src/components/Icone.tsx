export function Icone({ nome }: { nome: string }) {
  const p = {
    play: <path d="M8 5.5v13l11-6.5z" fill="currentColor" stroke="none" />,
    check: <path d="m4.5 12.5 5 5L19.5 7" />,
    lock: (
      <>
        <rect x="5" y="11" width="14" height="9" rx="2" />
        <path d="M8 11V8a4 4 0 0 1 8 0v3" />
        <circle cx="12" cy="15.5" r="1.3" fill="currentColor" stroke="none" />
      </>
    ),
    target: (
      <>
        <circle cx="12" cy="12" r="8.5" />
        <circle cx="12" cy="12" r="4.8" />
        <circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none" />
      </>
    ),
    flame: (
      <path
        d="M12 2.8c1.1 3-2.2 4.6-2.2 7.1a2.2 2.2 0 0 0 4.4 0c1.9 1.5 3 3.4 3 5.6A5.7 5.7 0 0 1 11.5 21 5.8 5.8 0 0 1 5.7 15.5C5.7 9.4 10.8 6.9 12 2.8z"
        fill="currentColor"
        stroke="none"
      />
    ),
    trophy: (
      <>
        <path d="M8 4h8v5a4 4 0 0 1-8 0z" />
        <path d="M8 5.2H4.8a.8.8 0 0 0-.8.8c0 2 1.5 3.4 3.6 3.6M16 5.2h3.2a.8.8 0 0 1 .8.8c0 2-1.5 3.4-3.6 3.6" />
        <path d="M12 13v3M8.5 20h7M12 16v4" />
      </>
    ),
    download: (
      <>
        <path d="M12 3v11" />
        <path d="m6.5 10 5.5 5.5L17.5 10" />
        <path d="M4 20.5h16" />
      </>
    ),
    save: (
      <>
        <path d="M5 3h11l3 3v15H5z" />
        <path d="M8 3v5h7V3" />
        <rect x="8" y="13" width="8" height="8" />
      </>
    ),
    send: (
      <>
        <path d="M21.5 2.5 11 13" />
        <path d="M21.5 2.5 14.3 21.5l-3.4-6.9L4 10.7z" />
      </>
    ),
    box: (
      <>
        <path d="M3 8l9-5 9 5v8l-9 5-9-5z" />
        <path d="m3 8 9 5 9-5" />
        <path d="M12 13v8" />
      </>
    ),
    users: (
      <>
        <circle cx="9" cy="8" r="3.2" />
        <path d="M3.5 19.5c.8-3.2 2.9-5 5.5-5s4.7 1.8 5.5 5" />
        <path d="M15.8 5.3a3.2 3.2 0 0 1 0 5.8M17.9 15c1.3.8 2.2 2.2 2.6 4.5" />
      </>
    ),
    printer: (
      <>
        <path d="M6 9V3h12v6" />
        <rect x="4" y="9" width="16" height="7" rx="2" />
        <path d="M6 14h12v7H6z" />
      </>
    ),
    sun: (
      <>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4" />
      </>
    ),
    moon: <path d="M20 13.8A8.2 8.2 0 1 1 10.2 4a6.6 6.6 0 0 0 9.8 9.8z" />,
    home: (
      <>
        <path d="m3.5 11 8.5-7.5L20.5 11" />
        <path d="M6 9.3V20h12V9.3" />
        <path d="M9.8 20v-5.2h4.4V20" />
      </>
    ),
  }[nome] ?? null;
  return (
    <svg className="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {p}
    </svg>
  );
}
