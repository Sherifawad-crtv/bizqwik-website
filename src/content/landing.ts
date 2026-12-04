import { plans } from "./plans.ts";

/**
 * Search landing pages (docs/SEO-KEYWORDS.md). Every line uses only facts already in the product content:
 * features.ts, apps.ts, plans.ts and faq.ts. No claims about features not listed there.
 */
export interface LandingUi {
  homeLabel: string;
  talk: string;
  seePlans: string;
  whatHeading: string;
  faqHeading: string;
  closing: string;
  footerHome: string;
  footerSupport: string;
}

export interface LandingPage {
  /** Language of the page; "ar" renders right to left (components/landing/LandingPage.tsx). */
  lang: "en" | "ar";
  slug: string;
  path: string;
  /** The same page in the other language, for hreflang and the footer switch. */
  altPath: string;
  altLabel: string;
  /** Short link text for footers that point to this page. */
  navLabel: string;
  ui: LandingUi;
  /** <title>, ends with the brand. */
  title: string;
  description: string;
  eyebrow: string;
  h1: string;
  lede: string;
  sections: { heading: string; text: string }[];
  forWho: { heading: string; text: string };
  faq: { question: string; answer: string }[];
}

const plan = (id: "solopreneur" | "grow") => plans.find((p) => p.id === id)!;
const price = (n: number | null) => (n ?? 0).toLocaleString("en-US");

export const uiEn: LandingUi = {
  homeLabel: "Bizqwik home",
  talk: "Talk to us",
  seePlans: "See plans",
  whatHeading: "What your studio gets.",
  faqHeading: "Questions studio owners ask.",
  closing: "We set up your studio with you.",
  footerHome: "Bizqwik",
  footerSupport: "Support",
};

const planFaq = {
  question: "How much does it cost?",
  answer: `Solopreneur is ${price(plan("solopreneur").priceEgpMonthly)} EGP a month for ${plan("solopreneur").clientsIncluded} members and 1 staff account. Grow is ${price(plan("grow").priceEgpMonthly)} EGP a month for ${plan("grow").clientsIncluded} members, ${plan("grow").staff} staff and all five apps. Prices exclude 14% VAT. Enterprise is priced on request.`,
};

export const landingPages: LandingPage[] = [
  {
    lang: "en",
    slug: "pilates-studio-software",
    path: "/pilates-studio-software",
    altPath: "/ar/pilates-studio-software",
    altLabel: "العربية",
    navLabel: "Pilates studio software",
    ui: uiEn,
    title: "Pilates studio software in Egypt | Bizqwik",
    description: "Class booking, memberships, QR check-in, InstaPay payments and coach payouts for pilates studios in Cairo and across Egypt. Plans from 1,290 EGP a month.",
    eyebrow: "For pilates studios in Egypt",
    h1: "Pilates studio software for Cairo and Egypt.",
    lede: "Book classes, check members in, take payment and pay coaches from one system, under your studio's own brand.",
    sections: [
      { heading: "Classes and the monthly schedule", text: "Plan the month with dates, start times and a coach for every class. Members book from your studio's own app or booking page." },
      { heading: "Memberships and class packs", text: "Set your prices, memberships and bundles. Members buy them in your app, and can freeze their own plan." },
      { heading: "QR check-in", text: "Members check in with a QR code, and the front desk can check them in and book them into classes." },
      { heading: "Payments in Egypt", text: "Take cash, card, wallet or InstaPay at the front desk. Renew or freeze a plan, and refund to the member's wallet." },
      { heading: "Coach payouts", text: "Coaches log their sessions and see their earnings at their tier's rate. At month end you settle, pay and mark it paid, with a clear record." },
      { heading: "Your studio's name, logo and colours", text: "Members see your brand, not ours: your name, logo, colours and web address, as a branded booking page or a branded client app." },
    ],
    forWho: {
      heading: "Which plan fits a pilates studio",
      text: `A solo instructor or a one-room studio fits Solopreneur at ${price(plan("solopreneur").priceEgpMonthly)} EGP a month. A studio with a team fits Grow at ${price(plan("grow").priceEgpMonthly)} EGP a month, with all five apps and a branded client app. Prices exclude 14% VAT.`,
    },
    faq: [
      {
        question: "Is Bizqwik made for pilates studios?",
        answer: "Bizqwik is made for fitness studios and gyms in Egypt. Pilates studios use it for classes, class packs, memberships, check-in, payments and coach payouts.",
      },
      {
        question: "Can members book classes themselves?",
        answer: "Yes. Members book classes in your studio's branded app or on your branded booking page, and check in with a QR code.",
      },
      { question: "Can we take InstaPay?", answer: "Yes. The front desk takes cash, card, wallet or InstaPay, and the founder app reviews and approves InstaPay receipts." },
      {
        question: "How do coach payouts work?",
        answer: "Coaches log their sessions. The accountant sees each coach's earnings for the month and runs the payout: settle, pay, mark paid.",
      },
      planFaq,
    ],
  },
  {
    lang: "en",
    slug: "gym-management-software-egypt",
    path: "/gym-management-software-egypt",
    altPath: "/ar/gym-management-software-egypt",
    altLabel: "العربية",
    navLabel: "Gym management software",
    ui: uiEn,
    title: "Gym management software in Egypt | Bizqwik",
    description: "Member records, QR check-in, InstaPay and card payments, staff attendance and coach payouts for gyms in Cairo and across Egypt. Plans from 1,290 EGP a month.",
    eyebrow: "For gyms in Egypt",
    h1: "Gym management software for Egypt.",
    lede: "Members, plans, check-in, payments and coach payouts in one system, with a branded app for your members.",
    sections: [
      { heading: "Every member on one record", text: "Find anyone by name or phone. Their plan, packages and wallet are on one record. Register a member, sell a plan and send the app invite in one step." },
      { heading: "Renewals, freezes and refunds", text: "Renew or freeze a plan from the front desk, and refund to the member's wallet." },
      { heading: "QR check-in", text: "Check members in at the front desk and book them into classes. Members can also check in from their own app with a QR code." },
      { heading: "Payments in Egypt", text: "Take cash, card, wallet or InstaPay. The founder app reviews and approves InstaPay receipts." },
      { heading: "Staff attendance", text: "See which coaches showed up and exactly when, with timestamps, on time or late against the assigned session time." },
      { heading: "Revenue and payouts", text: "Revenue, profit, coach payouts and active members in one dashboard. Each month the accountant settles, pays and marks the coach payout paid." },
    ],
    forWho: {
      heading: "Which plan fits a gym",
      text: `Grow fits a gym with a team: ${price(plan("grow").priceEgpMonthly)} EGP a month for ${plan("grow").clientsIncluded} members, ${plan("grow").staff} staff and all five apps. A small gym or an independent coach fits Solopreneur at ${price(plan("solopreneur").priceEgpMonthly)} EGP a month for ${plan("solopreneur").clientsIncluded} members. Prices exclude 14% VAT. Larger operators: contact us.`,
    },
    faq: [
      { question: "What does the front desk do in Bizqwik?", answer: "Register members, sell plans, check members in, book them into classes, and take cash, card, wallet or InstaPay." },
      { question: "Can members freeze their own plan?", answer: "Yes. Members can freeze their own plan in your studio's branded app." },
      { question: "Can I see which coaches were late?", answer: "Yes. Staff attendance shows who attended and exactly when, and who was late or on time against the assigned session time." },
      { question: "What if I have more members than my plan includes?", answer: "Each extra active member is charged at your plan's rate: 25 EGP on Solopreneur, 20 EGP on Grow. Extras never cost more than the next plan." },
      planFaq,
    ],
  },
];

export const landingBySlug = (slug: string) => landingPages.find((l) => l.slug === slug)!;

export { price as formatPrice };
