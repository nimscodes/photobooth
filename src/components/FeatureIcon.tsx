type IconName = "camera" | "sharing" | "printer" | "template" | "gallery" | "attendant" | "sparkles";

function iconForTitle(title: string): IconName {
  if (/print/i.test(title)) return "printer";
  if (/sharing|share|digital send/i.test(title)) return "sharing";
  if (/template|custom|layout/i.test(title)) return "template";
  if (/gallery|photo album/i.test(title)) return "gallery";
  if (/attendant|staff|professional/i.test(title)) return "attendant";
  if (/camera|booth|photo/i.test(title)) return "camera";
  return "sparkles";
}

const paths: Record<IconName, React.ReactNode> = {
  camera: <><path d="M4 7h3l2-3h6l2 3h3a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2Z"/><circle cx="12" cy="13" r="4"/></>,
  sharing: <><rect x="7" y="2" width="10" height="20" rx="2"/><path d="M10 5h4M11 19h2"/></>,
  printer: <><path d="M7 8V3h10v5M7 17H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-3"/><path d="M7 14h10v7H7zM17 11h2"/></>,
  template: <><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M3 9h18M9 9v12"/></>,
  gallery: <><rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="8" cy="9" r="1.5"/><path d="m4 17 5-5 3 3 3-4 6 6"/></>,
  attendant: <><circle cx="12" cy="8" r="4"/><path d="M4 21v-2a8 8 0 0 1 16 0v2"/></>,
  sparkles: <><path d="m12 3 2.2 6.8L21 12l-6.8 2.2L12 21l-2.2-6.8L3 12l6.8-2.2L12 3ZM19 2v4M17 4h4"/></>,
};

export default function FeatureIcon({ title }: { title: string }) {
  return (
    <span className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-neutral-100 text-neutral-600" aria-hidden="true">
      <svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        {paths[iconForTitle(title)]}
      </svg>
    </span>
  );
}
