// Blog posts. Each post targets one low-competition search phrase that no other
// page on the site targets (services, industries, keyword pages and case studies
// all aim at different phrases), so every post has its own canonical URL at
// /blog/<slug>/ and nothing competes with it internally.
//
// Text supports inline links written as [label](/path/) or [label](https://...).
// Rules: no invented client results, reviews or statistics. Facts about Meta,
// Google and Australian bodies link or point to where they can be checked.
import type { Faq } from "./site";

export type BlogSection = {
  h: string;
  p?: string[];
  list?: string[]; // bullet list (ticks)
  steps?: string[]; // numbered list
  note?: string[]; // grey box, e.g. a template or a warning
  after?: string[]; // paragraphs after the list
  figure?: Figure; // shown after the first paragraph
};

export type Figure = { src: string; alt: string; caption: string; width: number; height: number };

export type BlogPost = {
  slug: string; // served at /blog/<slug>/
  keyword: string; // primary search phrase (unique across the site)
  secondary: string[]; // supporting phrases used in headings and body
  title: string; // <title>, 60 characters or fewer
  metaDescription: string; // 155 characters or fewer
  h1: string;
  card: string; // short summary for the blog hub
  intro: string; // answer-first lead, contains the keyword
  quick: { h: string; items: string[] }; // short answer box under the intro
  published: string; // YYYY-MM-DD
  updated: string; // YYYY-MM-DD
  readMins: number;
  // Images live in public/blog/<slug>/: banner.svg (hero illustration) and
  // featured.png (1200x630, social share, schema image and blog hub card).
  bannerAlt: string;
  featuredAlt: string;
  serviceSlug: string; // the service this post leads to
  sections: BlogSection[];
  faqs: Faq[];
  related: string[]; // internal paths for the sidebar
  sources: { label: string; url: string }[];
};

export const blogHub = {
  title: "Marketing Blog for Sydney Businesses | Social Boost Sydney",
  metaDescription:
    "Plain-English guides on Meta ads, social media, Google Business Profile and SEO for Sydney business owners, from the Social Boost Sydney team.",
  h1: "Marketing guides for Sydney business owners",
  lead: "Practical, plain-English answers to the problems we see most often when Sydney businesses come to us: locked ad accounts, lost logins, and marketing that costs money without bringing in work.",
};

export const blogPosts: BlogPost[] = [
  // ───────────────────────── Meta ad account restricted ─────────────────────────
  {
    slug: "meta-ad-account-restricted-australia",
    keyword: "Meta ad account restricted Australia",
    secondary: [
      "Facebook ad account disabled",
      "advertising restricted on Facebook",
      "business locked out of Facebook and Instagram",
      "Meta request review",
    ],
    title: "Meta Ad Account Restricted in Australia? What to Do Next",
    metaDescription:
      "Meta ad account restricted or disabled? A step-by-step recovery plan for Australian businesses: find the cause, appeal properly and keep leads coming in.",
    h1: "Meta ad account restricted? A recovery plan for Australian businesses",
    card: "Your Facebook or Instagram ads have stopped and Meta says the account is restricted. What it means, how to appeal once and properly, and how to keep enquiries coming in while you wait.",
    intro:
      "If your Meta ad account is restricted in Australia, stop editing ads and do not open a new account. First find out exactly what Meta has restricted (your personal profile, the ad account, the business portfolio or the Page) and why, fix the cause, secure every admin login, and then send one clear review request. While you wait, keep enquiries coming in from channels Meta does not control, like Google Business Profile, your website and your email list.",
    quick: {
      h: "The short version",
      items: [
        "Find which asset is restricted and read the exact reason in Account Quality.",
        "Do not create a new ad account, profile or portfolio to get around it.",
        "Turn on two-factor login for every admin and remove anyone you don't know.",
        "Fix the cause (payment, ad copy, landing page or ID) before you appeal.",
        "Request a review once, with a short factual explanation, and keep screenshots.",
        "Move budget to Google and your own channels until Meta decides.",
      ],
    },
    published: "2026-12-28",
    updated: "2026-12-28",
    readMins: 11,
    bannerAlt: "Illustration of a Meta ad locked behind a padlock, with a warning sign and a review checklist",
    featuredAlt: "Meta ad account restricted? A recovery plan for Australian businesses",
    serviceSlug: "facebook-instagram-ads",
    sections: [
      {
        h: "Why this is hitting so many Australian businesses",
        p: [
          "Account restrictions are not new, but since 2025 Australian small businesses have reported far more of them, often with no warning and no clear reason. Hairdressers, beauty salons, event organisers, gyms and photographers have been among the businesses reported in the news as locked out of Facebook and Instagram for weeks or months, some after being wrongly flagged by Meta's automated systems.",
          "The Telecommunications Industry Ombudsman reported a 20% rise in complaints about digital platforms in 2025, mostly about account access, and said it could not resolve them because platforms sit outside its jurisdiction. The Small Business and Family Enterprise Ombudsman has publicly described losing a business account as being \"effectively like being blocked from engaging in trade and commerce\".",
          "So if this has happened to you, you are not alone, and it is rarely because you did something dodgy. But the way you respond in the first few days makes a big difference to how quickly you get back to advertising.",
        ],
      },
      {
        h: "Step 1: work out what has actually been restricted",
        p: [
          "\"Restricted\" can mean five different things, and each one is fixed in a different place. Open [Meta Business Suite](https://business.facebook.com/) and go to Account Quality (in some accounts it appears as Business support home). It lists every profile, Page, ad account and business portfolio you have access to, with a status next to each.",
        ],
        figure: {
          src: "/blog/meta-ad-account-restricted-australia/diagram.webp",
          alt: "Diagram of where a Meta restriction can sit: your personal Facebook profile, the business portfolio, and the ad account, Facebook Page, Instagram account or a single ad inside it",
          caption: "A restriction can sit on you, on the business portfolio or on one asset inside it. Find the level first, then fix it there.",
          width: 1100,
          height: 690,
        },
        list: [
          "Your personal profile is restricted from advertising: you personally cannot run or manage ads anywhere, even though the ad account itself may be fine. Another admin can keep the ads running.",
          "The ad account is disabled: nobody can run ads from that account. Common causes are payment problems, sudden spend on a new account or repeated policy breaches.",
          "The business portfolio (formerly Business Manager) is restricted: every ad account inside it is affected. This often follows a security issue or an admin who is restricted.",
          "The Facebook Page or Instagram account is restricted: the Page may be unpublished, hidden from search or unable to advertise.",
          "A single ad is rejected: this is not an account restriction. Edit the ad or request a review of that ad only.",
        ],
        after: [
          "Write down which of these applies, the exact wording Meta uses, and the date. You will need it for the review request and for any escalation later.",
        ],
      },
      {
        h: "Step 2: the common reasons Meta restricts small business ad accounts",
        p: [
          "Meta rarely explains itself in detail, but in our experience most restrictions on small Australian businesses come from a short list of causes. Find yours before you appeal, because a review request that does not fix the cause is usually refused.",
        ],
        list: [
          "Unusual login activity: someone logged in from a new country, a VPN, a freelancer's laptop overseas, or a hacked profile was added as an admin.",
          "Payment problems: a declined card, a chargeback, a card in someone else's name, or a big jump in daily spend on a brand new ad account.",
          "Ad copy that breaks policy: wording that implies something about the viewer (\"Struggling with your weight?\", \"Bad credit?\"), before and after photos, health claims, or sensational wording.",
          "Special ad categories not declared: ads about housing, jobs, credit and some financial products must be set up in a special category, with limited targeting.",
          "Landing page issues: a broken link, a page that does not match the ad, no privacy policy, or a site Meta's crawler cannot load.",
          "Being linked to a restricted asset: a Page, admin or payment method that was connected to a previously disabled account.",
          "Automated false positives: Meta's systems sometimes flag legitimate businesses, including for serious community standards breaches the business has nothing to do with. This is what many of the Australian businesses in the news reported.",
        ],
      },
      {
        h: "Step 3: secure the account before you appeal",
        p: [
          "If there is any chance a login was compromised, fix that first. A review request from an insecure account can be refused, and a hacker can undo your work.",
        ],
        steps: [
          "Turn on two-factor authentication for every person with access to the business portfolio, using an authenticator app rather than SMS where possible.",
          "Go to Settings, then People, in Meta Business Suite and remove anyone you do not recognise or no longer work with.",
          "Check Settings, then Partners, and remove any agency or freelancer that no longer manages your ads.",
          "Change the password on your personal Facebook profile and check Where you're logged in under Accounts Center.",
          "Make sure at least two trusted people in your business are full-control admins, so one restricted profile cannot lock you out completely.",
        ],
      },
      {
        h: "Step 4: fix the cause, then request a review once",
        p: [
          "Once you know the likely cause, fix it before you click Request review. Pay any failed balance, remove or rewrite ads that could be read as breaching policy, fix the landing page, and complete identity or business verification if Meta asks for it. Use your legal name exactly as it appears on your ID, and your ABN details exactly as they appear on the ABN Lookup.",
          "Then submit the review from Account Quality. Keep the explanation short and factual: who you are, what your business does, what you think caused the flag and what you have changed. Do not argue, do not paste long legal text, and do not submit the same request again and again. Repeated appeals do not speed things up and can count against you.",
        ],
        note: [
          "Example review note: \"We are a Sydney cleaning business (ABN 00 000 000 000) advertising end of lease cleaning. Our card was declined on 3 December, which we have now paid. We have also turned on two-factor login for both admins and removed a former contractor. Please review the ad account.\"",
        ],
        after: [
          "Take a screenshot of every screen: the restriction notice, the review confirmation and any emails from Meta. If this drags on, a dated record is the most useful thing you can have.",
        ],
      },
      {
        h: "Step 5: if the review is refused or nothing happens",
        p: [
          "Meta does not publish a fixed review time. Some reviews come back within a day or two; others take weeks, and some of the Australian cases reported in 2025 and 2026 took close to a year. If you are stuck, these are the realistic options:",
        ],
        list: [
          "Meta support chat: businesses that advertise can often reach Meta's support chat from the Business Help Centre. Availability depends on your account and spend.",
          "Meta Verified for business: the paid subscription includes access to direct support. It gives you a person to talk to, not a guaranteed outcome, so treat it as a way to be heard.",
          "The Small Business and Family Enterprise Ombudsman (ASBFEO): it cannot force Meta to act, but it is collecting small business cases and can guide you.",
          "Legal advice: if the restriction is costing you serious money, a lawyer can advise whether a formal letter is worth sending. This article is general information, not legal advice.",
        ],
        after: [
          "Help is coming, slowly. In November 2026 the federal government backed changes to its Digital Duty of Care legislation that allow for an independent ombudsman for digital platforms, after the ACCC and the Telecommunications Industry Ombudsman both called for one. It is not running yet, though, so for now no Australian body can order Meta to restore an account.",
        ],
      },
      {
        h: "What not to do while your account is restricted",
        list: [
          "Do not create a new ad account, a second personal profile or a new business portfolio to keep advertising. Meta treats this as circumventing its systems, and it is the fastest way to turn a temporary restriction into a permanent one.",
          "Do not pay a \"Meta recovery\" service that asks for your password or promises to get you reinstated. Nobody outside Meta can guarantee that, and fake Meta support pages and messages are a common scam.",
          "Do not log in from a VPN or let a freelancer log in as you from overseas.",
          "Do not keep editing and republishing the ads that were flagged.",
          "Do not delete your Page or Instagram account in frustration. A restriction can be lifted; a deleted account cannot be brought back.",
        ],
      },
      {
        h: "Keep the phone ringing while Meta decides",
        p: [
          "The businesses that cope best with a Meta restriction are the ones that never relied on Meta alone. Even if you get reinstated next week, use this as the push to spread your enquiries across channels you control.",
        ],
        list: [
          "Google Business Profile: for local businesses it often brings in more calls than social media. Make sure your categories, services, photos and reviews are up to date. Our [local SEO service](/services/local-seo/) covers this.",
          "Google Ads: search ads catch people who are already looking for what you do. You can move part of your Meta budget there within a day.",
          "Your email and SMS list: tell existing customers how to book with you while your socials are down. It costs almost nothing.",
          "Your website: make sure bookings, quotes and contact forms work without relying on Messenger or Instagram DMs.",
          "TikTok: if your audience is under 40, [TikTok marketing](/services/tiktok-marketing/) is a separate platform with its own ad system that Meta cannot switch off.",
        ],
      },
      {
        h: "How to make a restriction less likely next time",
        p: [
          "You cannot control Meta's automated systems, but you can remove most of the triggers we see. This is the setup we put in place for every client before we spend a dollar on [Facebook and Instagram ads](/services/facebook-instagram-ads/):",
        ],
        list: [
          "The business owns its own business portfolio, Page, Instagram, ad account and Pixel. Agencies get partner access only. (If an old agency still owns yours, read [how to get your Facebook Page back from an agency](/blog/get-facebook-page-back-from-agency/).)",
          "Business verification completed with your ABN, and your website domain verified in the portfolio.",
          "At least two owner admins with two-factor login, and no shared logins.",
          "One payment method in the business's name, with spend increased gradually on new ad accounts.",
          "Ad copy checked against Meta's advertising standards before it goes live, especially in health, beauty, finance, real estate and recruitment.",
          "Landing pages with a privacy policy, clear business details and fast load times, tracked with the Meta Pixel and Conversions API set up properly.",
        ],
      },
      {
        h: "When to bring in help",
        p: [
          "If your account was restricted after a hack, if your ads are your main source of leads, or if you have already had one review refused, it is worth getting someone who works inside Meta Business Suite every day to look at it. At Social Boost Sydney we check every asset in your portfolio, find the likely cause, tidy up the access and payment setup, prepare a review request you are comfortable submitting, and move your budget to Google in the meantime so leads keep coming in.",
          "We will be honest with you: no agency can force Meta to reinstate an account, and you should be wary of anyone who promises that. What we can do is give you the best possible chance and make sure your business is not this exposed again. [Book a free ad account check](/contact/) or message us on WhatsApp.",
        ],
      },
    ],
    faqs: [
      {
        q: "How long does a Meta ad account review take?",
        a: "Meta does not publish a set time. Many reviews are answered within a few days, but some take weeks, and some Australian businesses reported in the news waited many months. Submit one clear review request, keep screenshots, and plan for other channels in the meantime.",
      },
      {
        q: "Can I just open a new ad account while mine is restricted?",
        a: "No. Creating a new ad account, profile or business portfolio to keep advertising while one is restricted is treated by Meta as circumventing its systems. It usually gets the new account disabled too and can make the original restriction permanent.",
      },
      {
        q: "Will Meta Verified get my ad account back?",
        a: "Meta Verified for business gives you access to direct support, which can help you get a real answer. It does not guarantee that a restriction will be lifted.",
      },
      {
        q: "My personal profile is restricted from advertising. Can my business keep running ads?",
        a: "Usually yes. If the ad account and business portfolio are fine, another admin in your business can manage the ads while your profile is under review. This is why every business should have at least two trusted admins.",
      },
      {
        q: "Who can help if Meta won't respond?",
        a: "In Australia you can contact the Small Business and Family Enterprise Ombudsman (ASBFEO) for guidance, and seek legal advice if the loss is serious. A digital platforms ombudsman has been agreed by the federal government but, as of December 2026, it is not yet operating, so no Australian body can order Meta to restore an account. An experienced ads agency can help you prepare a stronger review request and move your advertising elsewhere in the meantime.",
      },
      {
        q: "Does Social Boost Sydney fix restricted Meta accounts?",
        a: "We audit your Meta setup, find the likely cause, secure access and payments, help you prepare the review request and keep your leads coming in through Google while you wait. We do not promise reinstatement, because only Meta can make that decision.",
      },
    ],
    related: ["/services/facebook-instagram-ads/", "/services/local-seo/", "/blog/get-facebook-page-back-from-agency/", "/contact/"],
    sources: [
      { label: "AAP: Why small business is fighting back against Meta bans", url: "https://aapnews.aap.com.au/news/why-small-business-is-fighting-back-against-meta-bans" },
      { label: "SmartCompany: Meta complaints process and small business owners", url: "https://www.smartcompany.com.au/marketing/facebook-instagram-meta-complaints-process-small-business-owners/" },
      { label: "Small Business Development Corporation (WA): Meta shutdowns, what small businesses need to know", url: "https://www.smallbusiness.wa.gov.au/blog/meta-shutdowns-what-small-businesses-need-know" },
      { label: "SmartCompany: New ombudsman to help businesses battle social media account bans", url: "https://www.smartcompany.com.au/technology/new-ombudsman-help-businesses-battle-social-media-account-bans-dodgy-online-conduct/" },
      { label: "Meta Business Help Centre", url: "https://www.facebook.com/business/help" },
    ],
  },

  // ───────────────────────── Get Facebook Page back from an agency ─────────────────────────
  {
    slug: "get-facebook-page-back-from-agency",
    keyword: "get Facebook Page back from agency",
    secondary: [
      "who owns my social media accounts",
      "regain admin access to Facebook business Page",
      "remove agency from Meta Business Suite",
      "transfer Google Business Profile ownership",
      "switching marketing agencies checklist",
    ],
    title: "How to Get Your Facebook Page Back From an Old Agency",
    metaDescription:
      "Old agency or ex-staff still control your Facebook Page, Instagram, Google profile or domain? How to check who owns what and get it all back in your name.",
    h1: "How to get your Facebook Page back from an old agency (and everything else they control)",
    card: "Your old agency or a former staff member still controls your Facebook Page, Instagram, ad account or Google profile. How to check who owns what, ask for it back and set things up so it never happens again.",
    intro:
      "To get your Facebook Page back from an old agency, open the Page's settings, go to Page access and see which business portfolio owns it. If it is the agency's, ask them in writing to release the Page, then add it to a business portfolio you own and give any future agency partner access only. Do the same check for Instagram, your ad account and Pixel, Google Business Profile, Google Analytics, Google Ads, your domain and your website, because agencies that hold one usually hold several.",
    quick: {
      h: "The short version",
      items: [
        "Spend 15 minutes listing every marketing account and who owns it.",
        "Send the agency one polite, written request with the full list and a deadline.",
        "Move each asset into accounts owned by your business, not a person.",
        "Pay any money you genuinely owe, so there is no excuse to hold things back.",
        "Give any new agency partner or manager access, never ownership.",
      ],
    },
    published: "2026-12-28",
    updated: "2026-12-28",
    readMins: 12,
    bannerAlt: "Illustration of a business Page card moving from an agency's folder into the business owner's own folder, with a key",
    featuredAlt: "How to get your Facebook Page back from an old agency",
    serviceSlug: "social-media-management",
    sections: [
      {
        h: "Why so many businesses don't own their own accounts",
        p: [
          "It usually happens with good intentions. An agency or freelancer sets up your Facebook Page, ad account or Google profile inside their own systems because it is quicker. A staff member creates the Instagram account on their personal email. A web developer registers your domain in their name. Years later, the relationship ends and you find out you cannot post, run ads or even see your own reviews without asking someone else.",
          "In most cases the agency is not trying to hold you hostage, and a clear request sorts it out in a day. But some will drag their feet, especially if there is a dispute about fees. Either way, the steps below work, and the sooner you start, the easier it is.",
        ],
      },
      {
        h: "First, do a 15-minute access audit",
        p: [
          "Before you contact anyone, make a list of every marketing account your business uses and check who owns it. Here is where to look for each one:",
        ],
        list: [
          "Facebook Page: on the Page, go to Settings, then Page setup, then Page access. Under Business account access you will see which business portfolio owns or manages the Page.",
          "Instagram: in Meta Business Suite go to Settings, then Accounts, then Instagram accounts. Also check which email address and phone number the Instagram login uses.",
          "Meta ad account: in Business Suite, Settings, then Accounts, then Ad accounts. Check whose business portfolio the ad account belongs to and whose card pays for it.",
          "Meta Pixel (now called a dataset): Settings, then Data sources. Check who owns it and whether it is only shared with you.",
          "Google Business Profile: search your business name on Google while logged in, open the profile menu, then Business Profile settings, then People and access. Check who is listed as Primary owner.",
          "Google Analytics 4 and Google Tag Manager: Admin, then Account access management. You want your business to have the Administrator role at the account level, not just the property.",
          "Google Ads: Tools, then Access and security. Check who has admin access and whether the account is linked to the agency's manager account.",
          "Domain name: look up the domain at your registrar or with an auDA-accredited WHOIS lookup. For a .com.au domain, the registrant should be your business and your ABN.",
          "Website and hosting: confirm you have the hosting login, an admin user on the website (for example a WordPress Administrator account in your own email) and a recent backup.",
        ],
        after: [
          "Mark each one as owned by us, shared with us, or owned by someone else. Anything in the last group goes on your request list.",
        ],
      },
      {
        h: "Getting your Facebook Page back",
        p: [
          "Meta now manages Pages through business portfolios (the new name for Business Manager). A Page can be owned by only one business portfolio at a time, and the owner decides who else can access it. To move it to your own portfolio:",
        ],
        steps: [
          "Create your own business portfolio in Meta Business Suite if you don't have one, using your business name and a work email you control. Add a second trusted person as an admin.",
          "If you still have full control of the Page through Facebook access, go to Page access and select Request release next to the agency's business. Their admin then has to approve it in their Business Suite.",
          "If you don't have access, ask the agency to remove the Page from their portfolio (Settings, Accounts, Pages, Remove) or to approve your request. Removing it from their portfolio does not delete the Page, its followers or its posts.",
          "Once it has left their portfolio, add it to yours: Settings, Accounts, Pages, Add, then Add an existing Page.",
          "If you want the agency to keep working on it, add them under Settings, then Partners, with only the tasks they need.",
        ],
        after: [
          "If the person who controls the Page is a former employee using their personal Facebook profile, the same steps apply: ask them in writing to give your business full control, then remove their access once the Page is in your portfolio.",
        ],
      },
      {
        h: "Instagram, your ad account and your Pixel",
        p: [
          "Instagram is easier than it looks. The key is the login: whoever controls the email address and phone number on the account controls the account. Ask for the login, change the password, change the email and phone to ones your business controls, turn on two-factor login, then connect it to your business portfolio.",
          "Ad accounts are harder. An ad account that was created inside the agency's business portfolio usually belongs to them, and its history cannot simply be moved to you. The practical fix is to create a new ad account in your own portfolio, with your own card, and give the agency partner access to it if they are staying on. You lose the old reporting history, so export your past campaign data as a spreadsheet before you leave.",
          "Your Pixel or dataset holds the tracking data that makes Meta ads work well. If the agency owns it, ask them to share it with your portfolio or, better, set up a new dataset you own and install it on your website with the Conversions API. It takes a few weeks of traffic for a new dataset to learn, so start this early.",
        ],
      },
      {
        h: "Google Business Profile, Analytics and Google Ads",
        p: [
          "Your Google Business Profile is often worth more to a local business than its Facebook Page, because it holds your reviews and drives calls from Google Maps. If someone else is the owner, ask them to go to People and access, add your business Google account as an owner, and then transfer primary ownership to you.",
          "If they won't respond, Google has a formal process. Go to [business.google.com/add](https://business.google.com/add), search for your business, and choose Request access. Google emails the current owner, who has 3 days to respond. If they do not, you may be offered the option to verify and claim the profile yourself. If you also see a duplicate profile during this, our [local SEO team](/services/local-seo/) can help merge it properly so you keep your reviews.",
          "For Google Analytics 4, Tag Manager and Google Ads, ask the agency to give your business Google account the Administrator role, then remove theirs or downgrade it. If your Google Ads account is linked to the agency's manager account, you can unlink it from Access and security once you have admin access. Make sure the billing profile is in your business name.",
        ],
      },
      {
        h: "Your domain and website",
        p: [
          "This is the one that hurts most if it goes wrong, because your website and email both depend on it. For .com.au domains, auDA rules require the registrant to be an Australian business or organisation, so the registrant on record should already be your business and ABN. If the agency registered it under their own ABN, ask them to start a change of registrant to your business through the registrar.",
          "If the domain is already in your name but managed in the agency's registrar account, ask for the domain password (sometimes called the auth or EPP code) and move it to a registrar account you control. Do the same for hosting: get the hosting login or move the site to your own hosting, and make sure you have your own Administrator account on the website itself.",
        ],
      },
      {
        h: "What to send the agency",
        p: [
          "Keep it short, polite and specific. A clear written list with a deadline is hard to ignore, and it gives you a record if you need to escalate. You can copy this and fill in the gaps:",
        ],
        note: [
          "Subject: Transfer of [Business name] marketing accounts",
          "Hi [Name], thanks for your work on our marketing. As we're changing how we manage it, please transfer the following to [Business name] (ABN [number]) by [date, 7 to 14 days away]:",
          "1. Facebook Page [link]: please release it from your business portfolio or approve our request. 2. Instagram @[handle]: login details so we can update the email and phone. 3. Google Business Profile: add [email] as owner and transfer primary ownership. 4. Google Analytics and Tag Manager: Administrator access for [email]. 5. Google Ads [account ID]: Administrator access for [email]. 6. Domain [domain]: the auth code, or a change of registrant to our business. 7. Website and hosting: Administrator logins. 8. An export of past ad campaign results.",
          "Please let us know if any invoices are outstanding so we can settle them. Thanks, [Your name]",
        ],
      },
      {
        h: "If the agency won't hand things over",
        p: [
          "Most handovers are done within a week once the request is in writing. If yours is not, work through these in order:",
        ],
        steps: [
          "Check your contract or terms. Many agency agreements say who owns the accounts and content, and what happens when you leave. If you owe money, paying it (or agreeing a plan) usually removes any reason to hold things back.",
          "Send a second, firmer written request that refers to the first one and sets a final date.",
          "Use the platforms' own processes: Google's Request access for your Business Profile, and Meta's Business Help Centre for Pages and Instagram accounts. Provide proof you own the business, such as your ABN registration and business name, and proof the Page represents your brand.",
          "If your business name or logo is a registered trade mark, Meta and Google both have intellectual property reporting forms you can use for accounts that use your brand without permission.",
          "Contact the Australian Small Business and Family Enterprise Ombudsman (ASBFEO) for free guidance on disputes with other businesses, and get legal advice if the accounts are worth a lot to you. This article is general information, not legal advice.",
        ],
        after: [
          "As a last resort, for small Pages and Instagram accounts it can be faster to start fresh in your own name and tell your customers to follow the new account. That is rarely the right answer for a Google Business Profile or domain, which are worth fighting for.",
        ],
      },
      {
        h: "How to set up your next agency so this never happens again",
        figure: {
          src: "/blog/get-facebook-page-back-from-agency/diagram.webp",
          alt: "Diagram showing your business as owner of the Facebook Page, Instagram, Meta ad account, Pixel, Google Business Profile, Google Analytics, Google Ads, domain and website, with the agency given partner access only",
          caption: "Your business owns every account; the agency is a guest with partner or manager access you can remove at any time.",
          width: 1100,
          height: 591,
        },
        p: [
          "The fix is simple: your business owns everything, and the agency is a guest. Every account sits in your business portfolio or your business Google account, paid with your card. The agency gets partner or manager access to do the work, and you can remove that access in two clicks if you ever part ways.",
          "That is how we work at Social Boost Sydney. When we take on a new [social media management](/services/social-media-management/) or [Facebook and Instagram ads](/services/facebook-instagram-ads/) client, the first job is often exactly this clean-up: moving the Page, Instagram, Pixel, Google Business Profile and analytics into the client's name, setting up two-factor logins, and documenting who has access to what. Your accounts stay in your name from day one, and after the first three months you are on a month-to-month arrangement.",
          "If you are stuck with an old agency, or you just want someone to check what you actually own, [book a free account access audit](/contact/). We will tell you what is in your name, what is not, and the fastest way to fix it, even if you decide not to work with us.",
        ],
      },
    ],
    faqs: [
      {
        q: "Who owns my business's social media accounts if an agency set them up?",
        a: "It depends on how they were set up and what your agreement says. On Meta, whichever business portfolio owns the Page or ad account controls it. On Google, the primary owner of your Business Profile controls it. If those are the agency's, you need them to transfer ownership, even if the accounts carry your business name.",
      },
      {
        q: "Will I lose my followers, posts or reviews if the Page is moved?",
        a: "No. Moving a Facebook Page or Instagram account between business portfolios, or transferring ownership of a Google Business Profile, keeps the followers, posts and reviews. Only ad account history and Pixel data stay with the original owner.",
      },
      {
        q: "Can Facebook give me my Page back if the agency refuses?",
        a: "Meta does not have a simple form for this. Start with a written request to the agency, then contact Meta through the Business Help Centre with proof you own the business. If your brand is a registered trade mark, Meta's intellectual property reporting process can also help.",
      },
      {
        q: "How long does it take to get my Google Business Profile back?",
        a: "If the current owner cooperates, it can be done in minutes. If not, use Request access at business.google.com/add. The current owner has 3 days to respond, and if they don't, Google may let you verify and claim the profile yourself.",
      },
      {
        q: "Is it safe to give a new agency admin access?",
        a: "It is safest to give agencies partner or manager access rather than making them owners or using your personal login. Your business stays the owner and you can remove their access at any time.",
      },
      {
        q: "Can Social Boost Sydney help me move my accounts?",
        a: "Yes. We audit who owns your Facebook Page, Instagram, ad account, Pixel, Google Business Profile, analytics, domain and website, write the transfer request for you, and set everything up in your business's name with partner access for us.",
      },
    ],
    related: ["/services/social-media-management/", "/services/facebook-instagram-ads/", "/services/local-seo/", "/blog/meta-ad-account-restricted-australia/", "/contact/"],
    sources: [
      { label: "Google: Request ownership of a Business Profile", url: "https://support.google.com/business/answer/4566671" },
      { label: "Meta Business Help Centre", url: "https://www.facebook.com/business/help" },
      { label: "auDA: .au domain eligibility and allocation", url: "https://www.auda.org.au/" },
      { label: "Australian Small Business and Family Enterprise Ombudsman", url: "https://www.asbfeo.gov.au/" },
    ],
  },
];

export const blogPath = (p: { slug: string }) => `/blog/${p.slug}/`;
export const featuredImage = (p: { slug: string }) => `/blog/${p.slug}/featured.png`;
