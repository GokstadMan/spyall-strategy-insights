import { LegalPage } from "@/components/LegalPage";
import { useLanguage } from "@/hooks/useLanguage";

const Privacy = () => {
  const { t } = useLanguage();

  const sections = [
    {
      title: t("Information we handle"),
      paragraphs: [
        t("When you create an account, Lovable Cloud handles your email address, password and sign-in session. Passwords are handled by the authentication service and are not shown in the app."),
        t("When you run an analysis, we store the submitted competitor URLs, the generated report and its creation date so you can open, export and delete it from your dashboard."),
        t("Your theme and language choices are stored locally in your browser so the site can remember them."),
      ],
    },
    {
      title: t("How the analysis works"),
      paragraphs: [
        t("SpyAll retrieves publicly available content from the website URLs you submit. The URLs and retrieved website text are sent through Lovable AI Gateway to Google's Gemini model to generate the requested analysis."),
        t("Do not submit confidential information or URLs that require unauthorized access. Reports are private to your account unless you export and distribute them yourself."),
      ],
    },
    {
      title: t("Payments"),
      paragraphs: [
        t("If you purchase unlimited access, Stripe processes the payment and receives information such as your email address and payment card details. SpyAll does not store your full card number."),
        t("We keep a record that your account has purchased access, together with the Stripe checkout session reference, so we can unlock the service and verify the purchase."),
      ],
      links: [{ label: t("Stripe's privacy policy"), href: "https://stripe.com/privacy" }],
    },
    {
      title: t("Lovable visitor analytics"),
      paragraphs: [
        t("Lovable's analytics uses no cookies, stores nothing on your device, does not keep IP addresses and does not identify visitors. Lovable collects this data for us. Lovable's privacy policy explains how it handles the data."),
        t("It records pages visited, where visitors came from, country, browser, operating system and device type, time spent, page loading speed, errors, and which buttons and links are clicked."),
        t("We record clicks and other actions for every visitor, unless your browser sends a Global Privacy Control signal."),
        t("We count basic visit statistics for every visitor: pages visited, time on page, page speed and errors. This uses no cookies and doesn't identify you."),
        t("Detailed analytics data is kept for 90 days, and daily summaries are kept for one year."),
      ],
      links: [{ label: t("Lovable's privacy policy"), href: "https://lovable.dev/privacy" }],
    },
    {
      title: t("Fonts"),
      paragraphs: [
        t("The site loads Space Grotesk and Inter from Google Fonts. Your browser connects to Google to retrieve the fonts, and Google receives the technical request needed to deliver them. Report content is not sent to Google Fonts."),
      ],
      links: [{ label: t("Google's privacy policy"), href: "https://policies.google.com/privacy" }],
    },
    {
      title: t("Cookies and browser storage"),
      paragraphs: [
        t("Our hosting provider sets one strictly necessary cookie. It makes sure every page you load comes from the same version of the site. It holds no information about you and expires within 7 days."),
        t("Signing in to SpyAll stores session information in your browser to keep you signed in. Your theme and language preferences are also stored in your browser. You can clear this data through your browser settings, but you may need to sign in again."),
        t("SpyAll does not currently use advertising pixels or a cookie banner."),
      ],
    },
    {
      title: t("Retention, deletion and your choices"),
      paragraphs: [
        t("You can delete individual reports from your dashboard. Account and purchase records are kept as needed to operate the service, prevent misuse and meet legal obligations."),
        t("To ask about access, correction or deletion of your account information, contact us. You may also have rights under the data protection laws that apply where you live."),
      ],
    },
    {
      title: t("Contact about privacy"),
      paragraphs: [t("Questions or requests about privacy can be sent to boehman2017@gmail.com.")],
    },
  ];

  return (
    <LegalPage
      eyebrow={t("SpyAll · Privacy")}
      title={t("Privacy Policy")}
      intro={t("This policy explains what SpyAll handles when you visit the site, create an account, analyze a competitor or purchase access.")}
      sections={sections}
    />
  );
};

export default Privacy;
