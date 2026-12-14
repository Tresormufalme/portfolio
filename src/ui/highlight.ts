export type Segment = { text: string; cls?: string };

const KEYWORDS = new Set(['public', 'private', 'final', 'class', 'return', 'new', 'static', 'void', 'import', 'package']);

/** Coloration syntaxique Java minimaliste (pour la carte de code animée). */
export function highlightJava(src: string): Segment[] {
  const re = /(\/\/[^\n]*)|("(?:[^"\\]|\\.)*")|(@\w+)|\b([A-Za-z_]\w*)\b(?=\s*\()|\b([A-Za-z_]\w*)\b|([^A-Za-z_"@/]+|\/)/g;
  const out: Segment[] = [];
  let m: RegExpExecArray | null;
  while ((m = re.exec(src))) {
    if (m[1]) out.push({ text: m[1], cls: 'tk-c' });
    else if (m[2]) out.push({ text: m[2], cls: 'tk-s' });
    else if (m[3]) out.push({ text: m[3], cls: 'tk-a' });
    else if (m[4]) out.push({ text: m[4], cls: KEYWORDS.has(m[4]) ? 'tk-k' : /^[A-Z]/.test(m[4]) ? 'tk-t' : 'tk-f' });
    else if (m[5]) out.push({ text: m[5], cls: KEYWORDS.has(m[5]) ? 'tk-k' : /^[A-Z]/.test(m[5]) ? 'tk-t' : undefined });
    else out.push({ text: m[6] });
  }
  return out;
}
