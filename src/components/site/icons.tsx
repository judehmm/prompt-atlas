import type { CategoryKey } from "@/data/content";

const paths: Record<CategoryKey, React.ReactNode> = {
  image: (<><rect x="4" y="6" width="24" height="20" rx="3" /><circle cx="12" cy="13" r="2.5" /><path d="M4 22l7-6 5 4 4-3 8 6" /></>),
  video: (<><rect x="4" y="8" width="18" height="16" rx="3" /><path d="M22 14l6-4v12l-6-4" /><path d="M10 13v6l5-3z" /></>),
  design: (<><path d="M16 4l3.5 7.5L27 13l-5.5 5 1.5 8-7-4-7 4 1.5-8L5 13l7.5-1.5z" /><circle cx="16" cy="15" r="2" /></>),
  web: (<><rect x="4" y="6" width="24" height="18" rx="3" /><path d="M4 11h24M8 8.5h.01M11 8.5h.01" /><path d="M10 28h12M16 24v4" /></>),
  social: (<><path d="M6 8h20a2 2 0 012 2v11a2 2 0 01-2 2H14l-6 5v-5H6a2 2 0 01-2-2V10a2 2 0 012-2z" /><path d="M10 14h12M10 18h7" /></>),
  business: (<><rect x="4" y="10" width="24" height="16" rx="3" /><path d="M12 10V7a1 1 0 011-1h6a1 1 0 011 1v3" /><path d="M4 17h24M16 15.5v3" /></>),
  writing: (<><path d="M8 4h11l5 5v19H8z" /><path d="M19 4v5h5M12 15h8M12 19h8M12 23h5" /></>),
  automation: (<><circle cx="16" cy="16" r="4" /><path d="M16 4v4M16 24v4M4 16h4M24 16h4M7.5 7.5l2.8 2.8M21.7 21.7l2.8 2.8M7.5 24.5l2.8-2.8M21.7 10.3l2.8-2.8" /></>),
  education: (<><path d="M3 12l13-6 13 6-13 6z" /><path d="M9 15v6c0 2 3.5 4 7 4s7-2 7-4v-6M29 12v7" /></>),
  data: (<><path d="M5 27h22" /><rect x="7" y="16" width="4" height="8" rx="1" /><rect x="14" y="10" width="4" height="14" rx="1" /><rect x="21" y="5" width="4" height="19" rx="1" /></>),
};

export function CategoryIcon({ k, className }: { k: CategoryKey; className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      {paths[k]}
    </svg>
  );
}
