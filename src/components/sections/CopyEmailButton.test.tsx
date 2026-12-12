// @vitest-environment jsdom
import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { NextIntlClientProvider } from "next-intl";
import { afterEach, describe, expect, test, vi } from "vitest";
import en from "../../../messages/en.json";
import { CopyEmailButton } from "./CopyEmailButton";

function renderButton() {
  return render(
    <NextIntlClientProvider locale="en" messages={en}>
      <CopyEmailButton email="hello@example.com" />
    </NextIntlClientProvider>,
  );
}

function setClipboard(value: unknown) {
  Object.defineProperty(navigator, "clipboard", { value, configurable: true });
}

afterEach(() => {
  setClipboard(undefined);
  vi.useRealTimers();
});

describe("CopyEmailButton", () => {
  test("copies the email and confirms", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    setClipboard({ writeText });
    renderButton();
    await userEvent.click(screen.getByRole("button", { name: "Copy email" }));
    expect(writeText).toHaveBeenCalledWith("hello@example.com");
    expect(await screen.findByRole("button", { name: "Copied!" })).toBeInTheDocument();
  });

  test("returns to the copy label after 2 seconds", async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    setClipboard({ writeText: vi.fn().mockResolvedValue(undefined) });
    renderButton();
    await userEvent.click(screen.getByRole("button", { name: "Copy email" }));
    await screen.findByRole("button", { name: "Copied!" });
    await act(() => vi.advanceTimersByTimeAsync(2000));
    expect(screen.getByRole("button", { name: "Copy email" })).toBeInTheDocument();
  });

  test("does nothing harmful when the clipboard API is missing", async () => {
    setClipboard(undefined);
    renderButton();
    await userEvent.click(screen.getByRole("button", { name: "Copy email" }));
    expect(screen.getByRole("button", { name: "Copy email" })).toBeInTheDocument();
  });

  test("does not claim success when copying is rejected", async () => {
    setClipboard({ writeText: vi.fn().mockRejectedValue(new Error("denied")) });
    renderButton();
    await userEvent.click(screen.getByRole("button", { name: "Copy email" }));
    expect(screen.queryByRole("button", { name: "Copied!" })).toBeNull();
    expect(screen.getByRole("button", { name: "Copy email" })).toBeInTheDocument();
  });
});
