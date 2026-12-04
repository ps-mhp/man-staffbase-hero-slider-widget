/*!
 * Copyright 2026, MHP Management und IT-Beratung GmbH and contributors.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *     http://www.apache.org/licenses/LICENSE-2.0
 */

import { cacheNewsSource, defaultNewsSource } from "./news-source";

it("caches channel discovery promises by menu ID", async () => {
  const discover = jest.fn(async (menuId: string) => [`channel-${menuId}`]);
  const source = cacheNewsSource({ ...defaultNewsSource, fetchNewsChannelIdsBelow: discover });

  const first = source.fetchNewsChannelIdsBelow("menu");
  const second = source.fetchNewsChannelIdsBelow("menu");
  const other = source.fetchNewsChannelIdsBelow("other");

  expect(first).toBe(second);
  expect(await first).toEqual(["channel-menu"]);
  expect(await other).toEqual(["channel-other"]);
  expect(discover).toHaveBeenCalledTimes(2);
  expect(discover).toHaveBeenNthCalledWith(1, "menu");
  expect(discover).toHaveBeenNthCalledWith(2, "other");
});
