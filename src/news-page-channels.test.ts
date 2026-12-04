/*!
 * Copyright 2026, MHP Management und IT-Beratung GmbH and contributors.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *     http://www.apache.org/licenses/LICENSE-2.0
 */

import type { MenuEntry, MenuLevel } from "@shared/staffbase/menu";
import type { MenuLevelLoader } from "@shared/staffbase/menu-tree";
import { fetchNewsChannelIdsBelow } from "./news-page-channels";

const entry = (id: string, href: string | null = null, hasChildren = false, hidden = false): MenuEntry => ({
  id,
  title: id,
  href,
  external: false,
  hasChildren,
  hidden,
});

const level = (id: string, children: MenuEntry[] = []): MenuLevel => ({
  entry: entry(id, null, children.length > 0),
  parentId: null,
  children,
});

describe("fetchNewsChannelIdsBelow", () => {
  it("finds unique News channels under pages, including hidden descendants", async () => {
    const root = level("root", [
      entry("page", "/content/page", true),
      entry("news-1", "/openlink/content/news/0123456789abcdef01234567"),
      entry("folder", null, true),
      entry("hidden", "/content/hidden", true, true),
      entry("external", "https://example.test/openlink/content/news/aaaaaaaaaaaaaaaaaaaaaaaa"),
      entry("wrong-id", "/openlink/content/news/not-an-id"),
    ]);
    const load: MenuLevelLoader = jest.fn(async (id) => {
      if (id === undefined) return null;
      if (id === "root") return root;
      if (id === "page") {
        return level(id, [
          entry("news-2", "/openlink/content/news/ABCDEF0123456789abcdef01?view=all"),
          entry("duplicate", "/openlink/content/news/0123456789ABCDEF01234567"),
        ]);
      }
      if (id === "hidden") return level(id, [entry("news-3", "/openlink/content/news/aaaaaaaaaaaaaaaaaaaaaaaa#latest")]);
      return level(id);
    });

    await expect(fetchNewsChannelIdsBelow("root", load)).resolves.toEqual([
      "0123456789abcdef01234567",
      "abcdef0123456789abcdef01",
      "aaaaaaaaaaaaaaaaaaaaaaaa",
    ]);
  });

  it("returns no channels when the root cannot be loaded", async () => {
    const load: MenuLevelLoader = jest.fn(async () => null);

    await expect(fetchNewsChannelIdsBelow("missing", load)).resolves.toEqual([]);
    expect(load).toHaveBeenCalledTimes(1);
  });

  it("includes channels through eight descendant levels", async () => {
    const load: MenuLevelLoader = jest.fn(async (id) => {
      if (id === undefined) return null;
      if (id === "root") return level(id, [entry("level-1", null, true)]);
      const depth = Number(id.replace("level-", ""));
      return level(id, depth < 8 ? [entry(`level-${depth + 1}`, depth === 7 ? "/openlink/content/news/1234567890abcdef12345678" : null, depth < 7)] : []);
    });

    await expect(fetchNewsChannelIdsBelow("root", load)).resolves.toEqual(["1234567890abcdef12345678"]);
    expect(load).toHaveBeenCalledWith("level-7");
    expect(load).not.toHaveBeenCalledWith("level-8");
  });
});
