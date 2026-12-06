// @vitest-environment happy-dom
import { act, createElement } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, expect, it } from "vitest";
import { LAYER } from "../../shared/lib/layers";
import { NewLayoutNotice } from "./NewLayoutNotice";

afterEach(() => {
  document.body.innerHTML = "";
  localStorage.clear();
});

it("keeps the persistent coach mark under dialogs and the command palette", () => {
  const root = createRoot(document.body.appendChild(document.createElement("div")));
  act(() => root.render(createElement(NewLayoutNotice)));

  const notice = document.querySelector<HTMLElement>(
    '[aria-label="Try the Focused layout"]',
  );
  expect(notice).not.toBeNull();
  expect(Number(notice!.style.zIndex)).toBeLessThan(LAYER.dialog);
});
