import { expect, test } from 'vitest';
import { getVisibleEntries } from '../src/entries';
import { CustomLogEvent, History } from '../src/types';

const track: History = {
  type: 'history',
  start: new Date(1000),
  end: new Date(2000),
  duration: 1000,
  stateObj: {
    entity_id: 'sensor.playback',
    state: 'playing',
    attributes: {},
    context: { id: '1', user_id: null, parent_id: null },
    last_changed: new Date(1000).toISOString(),
    last_updated: new Date(1000).toISOString(),
  },
  entity_name: 'Shield',
  state: 'playing',
  label: 'Ava Max: Kings & Queens',
  attributes: [],
  icon: { icon: 'mdi:play', color: undefined },
};
const stopped: History = { ...track, state: 'idle', label: 'Shield: Playback stopped', start: new Date(3000) };
const log: CustomLogEvent = {
  type: 'customLog',
  start: new Date(2000),
  entity: 'sensor.playback',
  entity_name: 'Shield',
  name: 'Media [TV]',
  message: 'Paused by user',
};
const entries = [track, stopped, log];

test('filters the displayed label before counting newest entries', () => {
  expect(getVisibleEntries(entries, { exclude_text: [' PLAYBACK STOPPED '], desc: true, max_items: 2 })).toEqual([
    log,
    track,
  ]);
});

test('matches any literal phrase in custom log names and messages', () => {
  expect(getVisibleEntries(entries, { exclude_text: ['playback stopped', '[tv]'] })).toEqual([track]);
  expect(getVisibleEntries(entries, { exclude_text: ['by USER'] })).toEqual([track, stopped]);
  expect(getVisibleEntries(entries, { exclude_text: ['.*'] })).toEqual([track, log, stopped]);
});

test('keeps existing rows when the list is missing or blank and allows all rows to be hidden', () => {
  expect(getVisibleEntries(entries, {})).toEqual([track, log, stopped]);
  expect(getVisibleEntries(entries, { exclude_text: ['', '  '] })).toEqual([track, log, stopped]);
  expect(getVisibleEntries(entries, { exclude_text: ['queens', 'playback', 'paused'] })).toEqual([]);
});
