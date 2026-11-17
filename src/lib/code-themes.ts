/** The TextMate theme shape Shiki loads; written out because `shiki` is not a direct dependency. */
interface CodeTheme {
  name: string;
  type: 'light' | 'dark';
  colors: Record<string, string>;
  settings: { scope?: string[]; settings: { foreground?: string; background?: string; fontStyle?: string } }[];
}

/**
 * Code block themes drawn on the brand's own code backgrounds (`--color-fd-card`:
 * #eceae3 in light, #141412 in dark). Four colours, as on the landing page:
 * text in ink or bone, keywords and attributes in the text-safe rust, strings and
 * literals in one cool tone, comments muted. Each clears 4.5:1 against the card,
 * secondary and muted backgrounds of its mode (worst case 4.69:1, rust on
 * #e6e3da). Operators and punctuation stay in the text colour.
 */
function theme(
  name: string,
  type: 'light' | 'dark',
  c: { bg: string; fg: string; rust: string; literal: string; comment: string },
): CodeTheme {
  return {
    name,
    type,
    colors: { 'editor.background': c.bg, 'editor.foreground': c.fg },
    settings: [
      { settings: { foreground: c.fg, background: c.bg } },
      {
        scope: ['comment', 'punctuation.definition.comment'],
        settings: { foreground: c.comment, fontStyle: 'italic' },
      },
      {
        scope: [
          'keyword',
          'storage',
          'storage.type',
          'storage.modifier',
          'meta.attribute',
          'punctuation.definition.attribute',
          'entity.name.function.macro',
          'support.macro',
          'markup.deleted',
        ],
        settings: { foreground: c.rust },
      },
      {
        scope: [
          'string',
          'constant.numeric',
          'constant.character',
          'constant.language',
          'markup.inserted',
        ],
        settings: { foreground: c.literal },
      },
      {
        scope: [
          'keyword.operator',
          'punctuation',
          'meta.brace',
          'variable',
          'entity.name',
          'support.type',
          'support.function',
          'string.unquoted.argument',
        ],
        settings: { foreground: c.fg },
      },
      {
        scope: ['meta.attribute variable', 'meta.attribute entity.name', 'meta.attribute punctuation'],
        settings: { foreground: c.rust },
      },
      {
        scope: ['meta.attribute string', 'meta.attribute constant.numeric'],
        settings: { foreground: c.literal },
      },
    ],
  };
}

export const uloLight = theme('ulo-light', 'light', {
  bg: '#eceae3',
  fg: '#0e0e0c',
  rust: '#a8431e',
  literal: '#2f5b4f',
  comment: '#5e5c55',
});

export const uloDark = theme('ulo-dark', 'dark', {
  bg: '#141412',
  fg: '#edebe5',
  rust: '#e0763f',
  literal: '#9cc2b0',
  comment: '#a3a199',
});
