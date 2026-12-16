import { Link } from "react-router-dom";
import { useLanguage } from "@/hooks/useLanguage";
import spyMark from "@/assets/spyall-mark.png";

export const SiteFooter = () => {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-border bg-card/40">
      <div className="container mx-auto px-4 py-8 sm:py-10">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <img src={spyMark} alt="" aria-hidden="true" className="h-8 w-8 rounded-full object-contain" />
            <div>
              <p className="font-display font-semibold text-foreground">SpyAll</p>
              <p className="text-sm text-muted-foreground">{t("Competitive intelligence for clearer decisions.")}</p>
            </div>
          </div>

          <nav aria-label={t("Footer")} className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link to="/terms" className="min-h-11 inline-flex items-center text-sm text-muted-foreground transition-colors hover:text-accent">
              {t("Terms")}
            </Link>
            <Link to="/privacy" className="min-h-11 inline-flex items-center text-sm text-muted-foreground transition-colors hover:text-accent">
              {t("Privacy")}
            </Link>
            <Link to="/contact" className="min-h-11 inline-flex items-center text-sm text-muted-foreground transition-colors hover:text-accent">
              {t("Contact")}
            </Link>
          </nav>
        </div>
        <p className="mt-6 text-xs text-muted-foreground">© {new Date().getFullYear()} SpyAll. {t("All rights reserved.")}</p>
      </div>
    </footer>
  );
};
