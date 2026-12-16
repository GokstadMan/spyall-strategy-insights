import { LegalPage } from "@/components/LegalPage";
import { useLanguage } from "@/hooks/useLanguage";

const Terms = () => {
  const { t } = useLanguage();

  const sections = [
    {
      title: t("Using SpyAll"),
      paragraphs: [
        t("SpyAll provides AI-assisted competitive intelligence based on publicly available website content. By using the service, you agree to these terms."),
        t("You are responsible for the URLs you submit and for how you use the generated reports."),
      ],
    },
    {
      title: t("Accounts and security"),
      paragraphs: [
        t("You must provide accurate account information and keep your password confidential. You are responsible for activity in your account."),
        t("Contact us if you believe someone has accessed your account without permission."),
      ],
    },
    {
      title: t("Reports and AI limitations"),
      paragraphs: [
        t("Reports may contain estimates, interpretations and inferred insights. AI-generated content can be incomplete or inaccurate, so verify important facts before making business decisions."),
        t("We do not guarantee that a website can be scanned or that every report will contain complete pricing, product or market information."),
      ],
    },
    {
      title: t("Acceptable use"),
      paragraphs: [
        t("Do not use SpyAll for unlawful activity, to violate another person's rights, to attempt unauthorized access, or to disrupt the service or the websites you analyze."),
        t("Only submit URLs that you are permitted to access and analyze."),
      ],
    },
    {
      title: t("Pricing and payment"),
      paragraphs: [
        t("New accounts can create two reports free of charge. Unlimited report creation is available for a one-time payment of $12.99."),
        t("Payments are processed by Stripe. This is a one-time purchase, not a recurring subscription. Contact us before purchasing if you have questions about the price or what is included."),
      ],
    },
    {
      title: t("Availability and changes"),
      paragraphs: [
        t("We may improve, change or discontinue features as the service develops. We do not promise uninterrupted availability."),
        t("If we make material changes to these terms, we will update the version published on this page. Continued use after a change means you accept the updated terms."),
      ],
    },
    {
      title: t("Liability and contact"),
      paragraphs: [
        t("To the extent permitted by applicable law, SpyAll is not liable for indirect losses or decisions made solely on the basis of an AI-generated report."),
        t("Nothing in these terms limits rights or remedies that cannot be limited under applicable consumer law. Questions about these terms can be sent to boehman2017@gmail.com."),
      ],
    },
  ];

  return (
    <LegalPage
      eyebrow={t("SpyAll · Legal")}
      title={t("Terms of Use")}
      intro={t("These terms explain the rules for using SpyAll, creating reports and purchasing unlimited access.")}
      sections={sections}
    />
  );
};

export default Terms;
