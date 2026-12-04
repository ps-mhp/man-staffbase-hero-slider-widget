/*!
 * Copyright 2026, MHP Management und IT-Beratung GmbH and contributors.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *     http://www.apache.org/licenses/LICENSE-2.0
 */

import { MENU_ENDPOINT, readMenuHref } from "@shared/staffbase/menu";
import type { MenuEntry } from "@shared/staffbase/menu";
import type { MenuLevel } from "@shared/staffbase/menu";
import { isStaffbaseId } from "@shared/staffbase/ids";
import {
  loadLevelsInParallel,
  MAX_TREE_REQUESTS,
} from "@shared/staffbase/menu-tree";
import type { MenuLevelLoader } from "@shared/staffbase/menu-tree";

const NEWS_CHANNEL = /^\/(?:openlink\/content\/news|news\/archive)\/([0-9a-f]{24})(?:[/?#]|$)/i;
const MAX_PAGE_DEPTH = 8;

const inFlightLevels = new Map<string, Promise<MenuLevel | null>>();

const loadFreshMenuLevel: MenuLevelLoader = (id) => {
  if (id === undefined || !isStaffbaseId(id)) return Promise.resolve(null);
  const known = inFlightLevels.get(id);
  if (known !== undefined) return known;
  const request = (async (): Promise<MenuLevel | null> => {
    try {
      const response = await fetch(`${MENU_ENDPOINT}/${id}`, {
        credentials: "same-origin",
        headers: { Accept: "application/json" },
      });
      if (!response.ok) return null;
      const raw = await response.json() as {
        id?: unknown;
        children?: { data?: unknown[] };
      };
      if (raw === null || !isStaffbaseId(raw.id)) return null;
      const entry = (node: { id: string; target?: { url?: unknown }; childrenIds?: unknown; visibility?: unknown }): MenuEntry => {
        const target = readMenuHref(node.target?.url);
        return {
          id: node.id.toLowerCase(), title: node.id, href: target?.href ?? null,
          external: target?.external ?? false,
          hasChildren: Array.isArray(node.childrenIds) && node.childrenIds.length > 0,
          hidden: Array.isArray(node.visibility) && node.visibility.length === 0,
        };
      };
      const children = Array.isArray(raw.children?.data) ? raw.children.data : [];
      return {
        entry: entry({ id: raw.id }), parentId: null,
        children: children.flatMap((child: unknown) => {
          if (typeof child !== "object" || child === null || !("id" in child) || !isStaffbaseId(child.id)) return [];
          return [entry(child as Parameters<typeof entry>[0])];
        }),
      };
    } catch {
      return null;
    }
  })().finally(() => inFlightLevels.delete(id));
  inFlightLevels.set(id, request);
  return request;
};

const addChannel = (entry: MenuEntry, ids: Set<string>): void => {
  const match = NEWS_CHANNEL.exec(entry.href ?? "");
  if (match !== null) ids.add(match[1].toLowerCase());
};

export async function fetchNewsChannelIdsBelow(
  menuId: string,
  load: MenuLevelLoader = loadFreshMenuLevel,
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
