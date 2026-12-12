import { DEFAULT_SHOW } from './const';
import { localize } from './localize/localize';

const showFields = ['state', 'duration', 'start_date', 'end_date', 'icon', 'separator'] as const;

const schema = [
  { name: 'entity', required: true, selector: { entity: {} } },
  {
    name: 'filters',
    type: 'expandable',
    flatten: true,
    icon: 'mdi:filter-outline',
    schema: [{ name: 'exclude_text', selector: { text: { multiple: true } } }],
  },
  {
    name: 'appearance',
    labelKey: 'appearance_option_name',
    type: 'expandable',
    flatten: true,
    icon: 'mdi:palette',
    schema: [
      { name: 'title', selector: { text: {} } },
      { name: 'hours_to_show', selector: { number: { mode: 'box', min: 1, step: 1 } } },
      { name: 'max_items', default: -1, selector: { number: { mode: 'box', min: -1, step: 1 } } },
      { name: 'no_event', selector: { text: {} } },
      { name: 'collapse', selector: { number: { mode: 'box', min: 0, step: 1 } } },
      { name: 'date_format', selector: { text: {} } },
      { name: 'desc', default: true, selector: { boolean: {} } },
    ],
  },
  {
    name: 'display',
    labelKey: 'show_option_name',
    type: 'expandable',
    flatten: true,
    icon: 'mdi:toggle-switch',
    schema: [
      {
        name: 'show',
        labelKey: 'show_option_name',
        type: 'grid',
        column_min_width: '100%',
        schema: showFields.map(name => ({
          name,
          labelKey: `display_${name}_label`,
          default: DEFAULT_SHOW[name],
          selector: { boolean: {} },
        })),
      },
      { name: 'custom_logs', labelKey: 'display_custom_logs_label', default: false, selector: { boolean: {} } },
    ],
  },
  { name: 'note', type: 'constant', labelKey: 'note' },
];

function computeLabel(field: { name: string; labelKey?: string }): string {
  return localize(`editor.${field.labelKey || `${field.name}_label`}`);
}

function computeHelper(field: { name: string }): string | undefined {
  if (field.name === 'max_items' || field.name === 'collapse' || field.name === 'exclude_text') {
    return localize(`editor.${field.name}_help`);
  }
  return undefined;
}

export const logbookConfigForm = { schema, computeLabel, computeHelper };
