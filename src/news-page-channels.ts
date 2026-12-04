/*!
 * Copyright 2026, MHP Management und IT-Beratung GmbH and contributors.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *     http://www.apache.org/licenses/LICENSE-2.0
 */

import { fetchMenuLevel } from "@shared/staffbase/menu";
import type { MenuEntry } from "@shared/staffbase/menu";
import {
  loadLevelsInParallel,
  MAX_TREE_REQUESTS,
} from "@shared/staffbase/menu-tree";
import type { MenuLevelLoader } from "@shared/staffbase/menu-tree";

const NEWS_CHANNEL = /^\/openlink\/content\/news\/([0-9a-f]{24})(?:[/?#]|$)/i;
const MAX_PAGE_DEPTH = 8;

const addChannel = (entry: MenuEntry, ids: Set<string>): void => {
  const match = NEWS_CHANNEL.exec(entry.href ?? "");
  if (match !== null) ids.add(match[1].toLowerCase());
};

export async function fetchNewsChannelIdsBelow(
  menuId: string,
  load: MenuLevelLoader = fetchMenuLevel,
): Promise<string[]> {
  const root = await load(menuId).catch(() => null);
  if (root === null) return [];

  const ids = new Set<string>();
  const seen = new Set<string>([root.entry.id]);
  const collect = (entries: MenuEntry[]): MenuEntry[] => {
    const next: MenuEntry[] = [];
    for (const entry of entries) {
      addChannel(entry, ids);
      if (entry.hasChildren && !seen.has(entry.id)) {
        seen.add(entry.id);
        next.push(entry);
      }
    }
    return next;
  };

  let frontier = collect(root.children);
  let requests = 1;
  for (
    let depth = 2;
    depth <= MAX_PAGE_DEPTH && frontier.length > 0 && requests < MAX_TREE_REQUESTS;
    depth++
  ) {
    const batch = frontier.slice(0, MAX_TREE_REQUESTS - requests);
    requests += batch.length;
    const levels = await loadLevelsInParallel(batch.map((entry) => entry.id), load);
    frontier = levels.flatMap((level) => (level === null ? [] : collect(level.children)));
  }
  return [...ids];
}
