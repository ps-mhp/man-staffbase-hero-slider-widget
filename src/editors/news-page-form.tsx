/*!
 * Copyright 2026, MHP Management und IT-Beratung GmbH and contributors.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *     http://www.apache.org/licenses/LICENSE-2.0
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

import * as React from "react";
import { ReactElement } from "react";
import { FormSection } from "@man/config-ui/form/form-section";
import { useConfigShell } from "@man/config-ui/shell/shell-context";
import { NewsPageItem } from "../hero-items";
import { IdSelect } from "./id-select";
import { NewsSource, usePages } from "./news-source";

export interface NewsPageFormProps {
  item: NewsPageItem;
  onPatch: (changes: Partial<NewsPageItem>) => void;
  source: NewsSource;
}

export function NewsPageForm({ item, onPatch, source }: NewsPageFormProps): ReactElement {
  const { issuesVisible } = useConfigShell();
  const pages = usePages(source, true);
  return (
    <FormSection title="Quelle">
      <IdSelect
        label="News-Seite"
        required
        hint="Die neuesten Beiträge untergeordneter News-Kanäle werden zu Folien."
        error={issuesVisible && item.menuId.trim() === "" ? "Ohne Seite wird dieser Eintrag nicht gezeigt." : undefined}
        value={item.menuId}
        options={pages.entries.map((page) => ({ id: page.menuId, title: page.title }))}
        loading={pages.loading}
        placeholder="Seite wählen …"
        unavailableNotice="Die Seitenliste ist hier nicht erreichbar. Trage die Menükennung der Seite ein."
        onChange={(menuId) => {
          const page = pages.entries.find((entry) => entry.menuId === menuId);
          onPatch({ menuId, pageId: page?.id });
        }}
        testId="news-page-source"
      />
    </FormSection>
  );
}
