import { HistoryOrCustomLogEvent, LogbookCardConfigBase } from './types';

export function getVisibleEntries(
  entries: HistoryOrCustomLogEvent[],
  config: Pick<LogbookCardConfigBase, 'exclude_text' | 'desc' | 'max_items'>,
): HistoryOrCustomLogEvent[] {
  const phrases = config.exclude_text?.map(text => text.trim().toLowerCase()).filter(Boolean);
  const visible = phrases?.length
    ? entries.filter(entry => {
        const text = entry.type === 'history' ? entry.label : `${entry.name} - ${entry.message}`;
        const lowerText = text.toLowerCase();
        return !phrases.some(phrase => lowerText.includes(phrase));
      })
    : [...entries];

  visible.sort((a, b) => a.start.valueOf() - b.start.valueOf());
  if (config.desc) {
    visible.reverse();
  }
  return config.max_items && config.max_items > 0 ? visible.slice(0, config.max_items) : visible;
}
