import type { Rig } from './manifest';

// Existing bookmarks and article links always select the first diagram.
export function rigAnchor({ year, yearOccurrence = 1 }: Rig): string {
  return yearOccurrence === 1 ? `rig-${year}` : `rig-${year}-${yearOccurrence}`;
}

export function diagramSuffix({ yearOccurrence = 1 }: Rig): string {
  return yearOccurrence === 1 ? '' : `, diagram ${yearOccurrence}`;
}
