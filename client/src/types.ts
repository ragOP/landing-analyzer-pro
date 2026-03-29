export interface CTA {
  kind: string;
  tag: string;
  text: string;
  href: string | null;
  onclick: string | null;
  position: { x: number; y: number; width: number; height: number };
}

export interface ScriptEntry {
  index: number;
  src: string | null;
  type: string;
  async: boolean;
  defer: boolean;
  inline: string | null;
}

export interface Tracker {
  id: string;
  label: string;
  accent: string;
}

export interface AnalyzeSuccess {
  ok: true;
  url: string;
  ctas: CTA[];
  scripts: ScriptEntry[];
  trackers: Tracker[];
  meta: {
    finalUrl: string;
    title: string;
  };
}

export interface AnalyzeErrorBody {
  ok?: false;
  error: string;
}
