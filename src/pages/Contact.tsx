import { Mail } from "lucide-react";
import { SpyNavbar } from "@/components/SpyNavbar";
import { SiteFooter } from "@/components/SiteFooter";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/hooks/useLanguage";

const Contact = () => {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <SpyNavbar />
      <main className="flex-1">
        <div className="container mx-auto px-4 py-12 sm:py-16 lg:py-20">
          <div className="mx-auto max-w-2xl text-center">
            <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-accent">{t("SpyAll · Contact")}</p>
            <h1 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">{t("How can we help?")}</h1>
            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              {t("Send us questions about your account, payments, privacy or reports.")}
            </p>

            <div className="glass-card mt-10 rounded-2xl p-6 sm:p-10">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-accent/20 bg-accent/10">
                <Mail className="h-6 w-6 text-accent" />
              </div>
              <h2 className="mt-5 font-display text-xl font-semibold text-foreground">{t("Email SpyAll")}</h2>
              <a href="mailto:boehman2017@gmail.com" className="mt-3 inline-flex min-h-11 items-center break-all text-base text-accent underline-offset-4 hover:underline">
                boehman2017@gmail.com
              </a>
              <div className="mt-6">
                <Button asChild size="lg" className="min-h-12 bg-accent text-accent-foreground hover:bg-accent/90">
                  <a href="mailto:boehman2017@gmail.com">{t("Send email")}</a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
};

export default Contact;
