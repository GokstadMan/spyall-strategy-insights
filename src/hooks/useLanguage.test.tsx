import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { LanguageProvider } from "@/components/LanguageProvider";
import { useLanguage } from "./useLanguage";

const Example = () => {
  const { language, toggleLanguage, t } = useLanguage();
  return <button onClick={toggleLanguage}>{language}: {t("Get Started")}</button>;
};
beforeEach(() => localStorage.clear());
afterEach(cleanup);
describe("Language preference", () => {
  it("switches both directions and restores the choice after remounting", () => {
    const first = render(<LanguageProvider><Example /></LanguageProvider>);
    fireEvent.click(screen.getByRole("button", { name: "en: Get Started" }));
    expect(screen.getByRole("button", { name: "nb: Kom i gang" })).toBeInTheDocument();
    expect(document.documentElement.lang).toBe("nb");
    expect(localStorage.getItem("spyall-language")).toBe("nb");
    first.unmount();
    render(<LanguageProvider><Example /></LanguageProvider>);
    fireEvent.click(screen.getByRole("button", { name: "nb: Kom i gang" }));
    expect(screen.getByRole("button", { name: "en: Get Started" })).toBeInTheDocument();
    expect(document.documentElement.lang).toBe("en");
  });
  it("defaults to English for an unsupported stored language", () => {
    localStorage.setItem("spyall-language", "unsupported");
    render(<LanguageProvider><Example /></LanguageProvider>);
    expect(screen.getByRole("button", { name: "en: Get Started" })).toBeInTheDocument();
  });
});