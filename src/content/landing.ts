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
  {
    lang: "en",
    slug: "yoga-studio-software-egypt",
    path: "/yoga-studio-software-egypt",
    altPath: "/ar/yoga-studio-software-egypt",
    altLabel: "العربية",
    navLabel: "Yoga studio software",
    ui: uiEn,
    title: "Yoga studio software in Egypt | Bizqwik",
    description: "Class booking, memberships, class packs, QR check-in, InstaPay payments and teacher payouts for yoga studios in Cairo and across Egypt. Plans from 1,290 EGP a month.",
    eyebrow: "For yoga studios in Egypt",
    h1: "Yoga studio software for Cairo and Egypt.",
    lede: "Schedule classes, let students book in your studio's own app, take payment and pay your teachers, all from one system.",
    sections: [
      { heading: "Classes and the monthly schedule", text: "Plan the month with dates, start times and a coach for every class. Students book from your studio's own app or booking page." },
      { heading: "Memberships and class packs", text: "Set your prices for memberships and class bundles (monthly, 3-month, annual, class passes). Students buy them in your app and can freeze their own plan." },
      { heading: "QR check-in", text: "Students check in with a QR code, and the front desk can check them in and book them into a class." },
      { heading: "Payments in Egypt", text: "Take cash, card, wallet or InstaPay at the front desk. Renew or freeze a plan, and refund to the student's wallet." },
      { heading: "Teacher payouts", text: "Teachers (coaches in Bizqwik) log their sessions and see their earnings. At month end you settle, pay and mark it paid, with a clear record." },
      { heading: "Your studio's own brand", text: "Students see your name, logo, colours and web address, as a branded booking page or a branded client app." },
    ],
    forWho: {
      heading: "Which plan fits a yoga studio",
      text: `A solo teacher or a one-room studio fits Solopreneur at ${price(plan("solopreneur").priceEgpMonthly)} EGP a month. A studio with a team fits Grow at ${price(plan("grow").priceEgpMonthly)} EGP a month, with all five apps and a branded client app. Prices exclude 14% VAT.`,
    },
    faq: [
      { question: "Can Bizqwik run a yoga studio?", answer: "Yes. Bizqwik is made for class-based fitness studios in Egypt: a class schedule, class packs and memberships, check-in, payments and coach payouts." },
      { question: "Can students book classes themselves?", answer: "Yes. Students book in your studio's branded app or on your branded booking page, and check in with a QR code." },
      { question: "Can students freeze their membership?", answer: "Yes. Members can freeze their own plan in your studio's branded app." },
      planFaq,
    ],
  },
  {
    lang: "en",
    slug: "gym-check-in-system-egypt",
    path: "/gym-check-in-system-egypt",
    altPath: "/ar/gym-check-in-system-egypt",
    altLabel: "العربية",
    navLabel: "Gym check-in system",
    ui: uiEn,
    title: "QR check-in system for gyms and studios in Egypt | Bizqwik",
    description: "QR check-in for members, front-desk check-in, class booking and staff attendance with timestamps for gyms and studios in Egypt. Plans from 1,290 EGP a month.",
    eyebrow: "Check-in and attendance",
    h1: "QR check-in for gyms and studios in Egypt.",
    lede: "Members check in with a QR code. The front desk can check anyone in. You see who attended, and when.",
    sections: [
      { heading: "Members check in with a QR code", text: "Members check in from their own app with a QR code, in your studio's own brand." },
      { heading: "Front-desk check-in", text: "The front desk checks members in and books them into classes, from the same screen where they register members and sell plans." },
      { heading: "Every member on one record", text: "Find anyone by name or phone. Their plan, packages and wallet are on one record." },
      { heading: "Staff attendance", text: "See which coaches showed up, with exact timestamps, and who was late or on time against the assigned session time." },
      { heading: "Classes and booking", text: "Members book classes in your branded app or on your booking page. The front desk can book them too." },
      { heading: "Active members and revenue", text: "Revenue, profit, coach payouts and active members in one dashboard." },
    ],
    forWho: {
      heading: "Which plan fits",
      text: `Solopreneur at ${price(plan("solopreneur").priceEgpMonthly)} EGP a month for ${plan("solopreneur").clientsIncluded} members suits a small gym or an independent coach. Grow at ${price(plan("grow").priceEgpMonthly)} EGP a month for ${plan("grow").clientsIncluded} members, ${plan("grow").staff} staff and all five apps suits a team. Prices exclude 14% VAT.`,
    },
    faq: [
      { question: "How do members check in?", answer: "With a QR code from their own app. The front desk can also check them in." },
      { question: "Can I see which coaches were late?", answer: "Yes. Staff attendance shows who attended and exactly when, and who was late or on time against the assigned session time." },
      { question: "Does check-in work for classes?", answer: "Yes. The front desk can check members in and book them into classes, and members book classes in your branded app." },
      planFaq,
    ],
  },
  {
    lang: "en",
    slug: "accept-instapay-gym-studio-egypt",
    path: "/accept-instapay-gym-studio-egypt",
    altPath: "/ar/accept-instapay-gym-studio-egypt",
    altLabel: "العربية",
    navLabel: "InstaPay for gyms and studios",
    ui: uiEn,
    title: "Accept InstaPay, cash and card at your gym or studio | Bizqwik",
    description: "Take cash, card, wallet or InstaPay for memberships, with receipt approval, renewals, freezes and refunds, for gyms and studios in Egypt. Plans from 1,290 EGP a month.",
    eyebrow: "Payments in Egypt",
    h1: "Take InstaPay, cash and card for memberships.",
    lede: "One system for every way your members pay in Egypt, with a clear record of each payment and each payout.",
    sections: [
      { heading: "Four ways to pay", text: "The front desk takes cash, card, wallet or InstaPay." },
      { heading: "InstaPay receipt approval", text: "InstaPay receipts are reviewed and approved in the founder app, so you see what came in before it counts." },
      { heading: "Renewals, freezes and refunds", text: "Renew or freeze a plan from the front desk, and refund to the member's wallet." },
      { heading: "Wallet and loyalty points", text: "In the client app, members top up a wallet and earn loyalty points." },
      { heading: "Coach payouts", text: "Coaches log their sessions and see their earnings. Each month the accountant settles, pays and marks the payout paid." },
      { heading: "Revenue in one place", text: "Revenue, profit, coach payouts and active members in one dashboard." },
    ],
    forWho: {
      heading: "Pricing in EGP",
      text: `Solopreneur is ${price(plan("solopreneur").priceEgpMonthly)} EGP a month and Grow is ${price(plan("grow").priceEgpMonthly)} EGP a month. Prices exclude 14% VAT, which is added on the invoice. Enterprise is priced on request.`,
    },
    faq: [
      { question: "Can we take InstaPay?", answer: "Yes. The front desk takes cash, card, wallet or InstaPay, and the founder app reviews and approves InstaPay receipts." },
      { question: "Can I refund a member?", answer: "Yes. Refunds go to the member's wallet." },
      { question: "How do coach payouts work?", answer: "The accountant sees each coach's earnings for the month and runs the payout: settle, pay, mark paid." },
      planFaq,
    ],
  },
  {
    lang: "en",
    slug: "gym-membership-software-egypt",
    path: "/gym-membership-software-egypt",
    altPath: "/ar/gym-membership-software-egypt",
    altLabel: "العربية",
    navLabel: "Gym membership software",
    ui: uiEn,
    title: "Gym membership software in Egypt | Bizqwik",
    description: "Member records, monthly, 3-month and annual plans, class passes, renewals, freezes and refunds for gyms and studios in Egypt. Plans from 1,290 EGP a month.",
    eyebrow: "Memberships",
    h1: "Gym membership software for Egypt.",
    lede: "Sell plans, renew them, freeze them and refund them, with every member on one record.",
    sections: [
      { heading: "Plans and class bundles", text: "Monthly, 3-month and annual memberships and class passes, at the prices you set." },
      { heading: "Every member on one record", text: "Find anyone by name or phone. Plan, packages and wallet are on one record. Register a member, sell a plan and send the app invite in one step." },
      { heading: "Renew and freeze", text: "Renew or freeze a plan from the front desk. Members can also freeze their own plan in the branded app." },
      { heading: "Refunds", text: "Refund to the member's wallet." },
      { heading: "Reminders as an add-on", text: "WhatsApp and SMS messages for reminders, renewals and announcements are available as an add-on." },
      { heading: "More than one branch", text: "Add another branch with the Extra location add-on." },
    ],
    forWho: {
      heading: "Which plan fits",
      text: `Grow fits a gym with a team: ${price(plan("grow").priceEgpMonthly)} EGP a month for ${plan("grow").clientsIncluded} members, ${plan("grow").staff} staff and all five apps. Solopreneur at ${price(plan("solopreneur").priceEgpMonthly)} EGP a month for ${plan("solopreneur").clientsIncluded} members fits a small gym. Prices exclude 14% VAT.`,
    },
    faq: [
      { question: "What membership types can we sell?", answer: "Monthly, 3-month and annual memberships, and class passes, at the prices you set." },
      { question: "Can members freeze their own plan?", answer: "Yes. Members can freeze their own plan in your studio's branded app." },
      { question: "Can I send renewal reminders?", answer: "Yes, with the WhatsApp / SMS messages add-on, for reminders, renewals and announcements." },
      planFaq,
    ],
  },
  {
    lang: "en",
    slug: "how-to-choose-gym-software-egypt",
    path: "/how-to-choose-gym-software-egypt",
    altPath: "/ar/how-to-choose-gym-software-egypt",
    altLabel: "العربية",
    navLabel: "How to choose gym software",
    ui: uiEn,
    title: "How to choose gym and studio management software in Egypt | Bizqwik",
    description: "Six things to check before you pick gym or studio software in Egypt: payments, check-in, coach payouts, member app, language and price in EGP.",
    eyebrow: "Buyer's guide",
    h1: "How to choose gym management software in Egypt.",
    lede: "Six things worth checking before you commit, and how Bizqwik answers each.",
    sections: [
      { heading: "1. Egyptian payments", text: "Check that the front desk can take cash, card, wallet and InstaPay, and that someone reviews InstaPay receipts. Bizqwik does all four and approves InstaPay receipts in the founder app." },
      { heading: "2. Check-in and attendance", text: "Look for QR check-in for members and a record of when staff arrive. Bizqwik has both, with timestamps." },
      { heading: "3. Coach payouts", text: "If coaches are paid per session, the system should log sessions and total earnings per month. In Bizqwik coaches log sessions and the accountant settles, pays and marks it paid." },
      { heading: "4. A branded member experience", text: "Members should see your name, logo and colours, not the vendor's. Bizqwik offers a branded booking page or a branded client app." },
      { heading: "5. Clear pricing in EGP", text: "Ask for the monthly price in EGP, what is included and what VAT adds. Bizqwik's public plans are priced in EGP excluding 14% VAT." },
      { heading: "6. Setup help", text: "Ask who sets the system up with you. Bizqwik sets your studio up with you." },
    ],
    forWho: {
      heading: "Where Bizqwik fits",
      text: `Bizqwik is for fitness studios and gyms in Egypt. Plans start at ${price(plan("solopreneur").priceEgpMonthly)} EGP a month and exclude 14% VAT. Talk to us and we will tell you honestly whether it fits.`,
    },
    faq: [
      { question: "What should gym software do in Egypt?", answer: "Manage members and plans, check people in, take Egyptian payment methods including InstaPay, track coach payouts, and give members a branded app or booking page." },
      { question: "Does the software need an app for members?", answer: "It helps. Members book classes, check in with a QR code and manage their plan in a branded app, or book on a branded page." },
      planFaq,
    ],
  },
];

export const landingBySlug = (slug: string) => landingPages.find((l) => l.slug === slug)!;

export { price as formatPrice };
