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
  subs?: { h: string; p: string[] }[]; // H3 subsections, shown last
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
          "Google Business Profile: for local businesses it often brings in more calls than social media. Make sure your categories, services, photos and reviews are up to date. No shopfront? You can still [rank on Google Maps as a service-area business](/blog/rank-on-google-maps-without-a-shopfront/). Our [local SEO service](/services/local-seo/) covers this.",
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
          "Landing pages with a privacy policy, clear business details and fast load times, tracked with the Meta Pixel and Conversions API set up properly. If you run lead forms, set them up to [filter out junk and fake leads](/blog/facebook-lead-ads-fake-leads/) from the start.",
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
    related: ["/services/facebook-instagram-ads/", "/services/local-seo/", "/blog/get-facebook-page-back-from-agency/", "/blog/facebook-lead-ads-fake-leads/", "/contact/"],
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
          "If they won't respond, Google has a formal process. Go to [business.google.com/add](https://business.google.com/add), search for your business, and choose Request access. Google emails the current owner, who has 3 days to respond. If they do not, you may be offered the option to verify and claim the profile yourself. If you also see a duplicate profile during this, our [local SEO team](/services/local-seo/) can help merge it properly so you keep your reviews. Once it is back in your name, check it is set up correctly; if you work from home or on site, follow our guide to [ranking on Google Maps without a shopfront](/blog/rank-on-google-maps-without-a-shopfront/).",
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
    related: ["/services/social-media-management/", "/services/facebook-instagram-ads/", "/services/local-seo/", "/blog/meta-ad-account-restricted-australia/", "/blog/rank-on-google-maps-without-a-shopfront/", "/contact/"],
    sources: [
      { label: "Google: Request ownership of a Business Profile", url: "https://support.google.com/business/answer/4566671" },
      { label: "Meta Business Help Centre", url: "https://www.facebook.com/business/help" },
      { label: "auDA: .au domain eligibility and allocation", url: "https://www.auda.org.au/" },
      { label: "Australian Small Business and Family Enterprise Ombudsman", url: "https://www.asbfeo.gov.au/" },
    ],
  },
  // ───────────────────────── Facebook lead ads fake leads ─────────────────────────
  {
    slug: "facebook-lead-ads-fake-leads",
    keyword: "Facebook lead ads fake leads",
    secondary: [
      "junk leads from Facebook ads",
      "Facebook leads not answering the phone",
      "Meta instant form higher intent",
      "improve Facebook lead quality",
    ],
    title: "Facebook Lead Ads Fake Leads? How to Stop Junk Enquiries",
    metaDescription:
      "Getting fake names, wrong numbers and people who never answer from Facebook lead ads? How Sydney businesses filter out junk leads and get real enquiries.",
    h1: "Facebook lead ads bringing fake leads? How to get real enquiries instead",
    card: "Cheap leads that never answer the phone are not cheap. Why Facebook and Instagram lead forms attract junk, and the form, targeting and follow-up changes that fix it.",
    intro:
      "Facebook lead ads bring fake leads when the form is too easy to submit and the campaign is told to find as many form fills as possible. Meta then finds the people most likely to tap Submit, not the people most likely to buy. The fix is to add friction in the right places (a Higher intent form, phone verification and one or two qualifying questions), call every lead within minutes, and send Meta feedback on which leads became customers so it can find more like them.",
    quick: {
      h: "The short version",
      items: [
        "Switch the instant form from More volume to Higher intent, so people review their details before they submit.",
        "Turn on phone number verification (SMS code) if it is available in your ads account.",
        "Add one or two qualifying questions, such as suburb and job type, with multiple choice answers.",
        "Be clear about price or minimums in the ad and on the form, so tyre-kickers filter themselves out.",
        "Call or message every lead within five minutes while they still remember filling in the form.",
        "Tell Meta which leads turned into customers (CRM or conversion leads) and judge the campaign on cost per customer, not cost per lead.",
      ],
    },
    published: "2027-01-02",
    updated: "2027-01-02",
    readMins: 10,
    bannerAlt: "Illustration of a lead form on a phone with some fake entries crossed out and a verified lead marked with a tick",
    featuredAlt: "Facebook lead ads bringing fake leads? How to get real enquiries instead",
    serviceSlug: "facebook-instagram-ads",
    sections: [
      {
        h: "What a \"fake\" Facebook lead usually is",
        p: [
          "When Sydney business owners tell us their Facebook leads are fake, they usually mean one of five different things. It is worth knowing which one you have, because each has a different fix.",
        ],
        list: [
          "Accidental submissions: the form autofills the person's name, email and phone number, so one or two taps sends it. Some people do not even realise they have enquired.",
          "Wrong or old details: Meta fills in the email and phone number saved on the profile, which may be a work email from five years ago or a number that no longer works.",
          "Curious, not ready: real people who were interested for a moment, with no budget or urgency. They answer, but they never book.",
          "Out of area or wrong service: someone in Perth asking about a Sydney-only service, or asking for a job you do not do.",
          "Spam and bots: made-up names, random numbers and gibberish. On Meta this is less common than on website forms, but it does happen, especially with broad targeting.",
        ],
        after: [
          "In our experience most junk leads are the first three types. They are real Facebook and Instagram users, the form just made it too easy for them to enquire without meaning it. That is good news, because form settings and follow-up fix most of it.",
        ],
      },
      {
        h: "Why Meta sends you leads that never answer",
        p: [
          "A lead ad campaign optimised for leads tells Meta's delivery system one thing: get as many form submissions as possible for the budget. The system is very good at that. It learns which people tap Submit most easily and shows your ad to more of them. If nobody tells it which of those leads became paying customers, it has no reason to look for buyers instead of form-fillers.",
          "That is why a campaign can show a cost per lead of a few dollars in Ads Manager while your phone stays quiet. The number Meta reports is correct. It just measures the wrong thing for your business.",
        ],
        figure: {
          src: "/blog/facebook-lead-ads-fake-leads/facebook-lead-ads-quality-filters.webp",
          alt: "Diagram of the four filters that turn Facebook lead ad form fills into real customers: the ad, the instant form, fast follow-up and feedback to Meta",
          caption: "Each stage filters out a different kind of junk lead. Feedback from the last stage teaches Meta who to find next time.",
          width: 1100,
          height: 560,
        },
      },
      {
        h: "Fix 1: change the form type to Higher intent",
        p: [
          "When you build an instant form in Ads Manager you choose a form type. More volume is the default and is built for the quickest possible submission. Higher intent adds a review screen where people check their details and confirm before the form is sent.",
          "That one extra step removes a large share of accidental submissions. You will usually get fewer leads and a higher cost per lead, and that is the point: you want fewer people who did not mean it.",
        ],
        figure: {
          src: "/blog/facebook-lead-ads-fake-leads/instant-form-settings-higher-intent.webp",
          alt: "Facebook instant form settings that reduce fake leads: Higher intent form type, SMS phone verification, a suburb question and a job type question",
          caption: "The four instant form settings that remove most junk leads before they reach your phone.",
          width: 1100,
          height: 640,
        },
        steps: [
          "In Ads Manager, open the ad set and go to the ad, then Instant form.",
          "Create a new form (you cannot change the type of a form that is already published).",
          "Under Form type, choose Higher intent.",
          "If you see an option to verify phone numbers or a Quality filters section, turn on SMS verification.",
          "Publish the form and swap it into the ad. Keep the old form's leads for comparison.",
        ],
        after: [
          "Meta has been rolling out phone number verification for instant forms since 2025. People receive a one-time code by SMS and must enter it before the form is sent, which stops made-up and mistyped numbers. It is not in every account yet, so if you do not see it, the Higher intent form is still worth switching to.",
        ],
      },
      {
        h: "Fix 2: ask questions that qualify the lead",
        p: [
          "Name, phone and email tells you nothing about whether someone is worth calling. One or two well chosen questions make the form slightly harder to submit by accident and give you what you need to prioritise your calls.",
        ],
        list: [
          "Suburb or postcode, as a multiple choice list of the areas you actually serve. This removes out-of-area leads before they reach you.",
          "Job type or service, so a cleaner knows if it is an end of lease clean or a weekly booking before calling.",
          "Timing: \"When do you need this done?\" with options like This week, This month, Just getting prices.",
          "Budget or size, where it matters: number of rooms, size of the project, or a price range.",
        ],
        after: [
          "Use multiple choice answers wherever you can. Short answer questions (\"Tell us about your project\") lower the number of form fills a lot, because they take effort on a phone keyboard. Save them for high value services where you want that effort.",
          "If Meta offers conditional logic in your account, you can show different questions depending on an earlier answer, so the form stays short for everyone.",
        ],
      },
      {
        h: "Fix 3: let the ad and the form do the filtering",
        p: [
          "The easiest lead to get rid of is the one who never submits. Be specific in the ad about who it is for and what it costs, and people who are not a fit will scroll past.",
        ],
        list: [
          "Say the area: \"Carpet cleaning for Inner West homes\" is clearer than \"Professional carpet cleaning\".",
          "Give a price guide or minimum: \"End of lease cleans from $X\" or \"Kitchen renovations from $X\" turns away people with the wrong budget.",
          "Avoid \"free\" as the main hook unless you really want everyone. Free quotes are fine; \"win a free\" or \"claim your free\" offers attract people who will never pay.",
          "Use the form's intro screen to say what happens next: \"We'll call you within 15 minutes during business hours to confirm a price.\" This sets expectations and tells people their number will be used.",
        ],
        after: [
          "Meta requires a link to your privacy policy on every instant form. Make sure it is a real page on your website that explains how you use the person's details. Under the Australian Privacy Principles, people should know why you are collecting their information.",
        ],
      },
      {
        h: "Fix 4: call every lead within five minutes",
        p: [
          "A lead from a form is at its warmest in the first few minutes. The person still has your ad in their head and their phone in their hand. An hour later they have forgotten which business they enquired with, and a day later many of them look fake because they do not pick up.",
        ],
        list: [
          "Get leads delivered instantly: connect the form to your CRM or use Meta's email or Business Suite notifications, rather than downloading a CSV once a week.",
          "Call first, then send an SMS if there is no answer: \"Hi Sarah, it's Tom from Inner West Cleaning, you asked about an end of lease clean. When's a good time to chat?\"",
          "Use the form's completion screen to offer a button to call you, message you on WhatsApp or book a time, so keen leads can act straight away.",
          "Don't rely on paid leads alone. Enquiries from Google Maps tend to be ready to book, and you don't pay per lead. If you work from home or a van, here is [how to show up on Google Maps without a shopfront](/blog/rank-on-google-maps-without-a-shopfront/).",
          "Track what happened to each lead (booked, no answer, wrong number, not a fit). You need this to judge the campaign and to feed back to Meta.",
        ],
      },
      {
        h: "Fix 5: tell Meta which leads became customers",
        p: [
          "This is the step most small businesses skip, and it makes the biggest long-term difference. If Meta only knows about form fills, it optimises for form fills. If it knows which leads turned into booked jobs, it can look for more people like them.",
        ],
        subs: [
          {
            h: "Option A: conversion leads optimisation",
            p: [
              "You connect your CRM (or a tool that sits between Meta and your spreadsheet) and send back a stage for each lead, such as contacted, qualified or converted. Once Meta has enough of these, you can set the campaign's performance goal to maximise conversion leads, and it starts looking for people who resemble your qualified leads instead of anyone who fills in a form.",
            ],
          },
          {
            h: "Option B: the Conversions API",
            p: [
              "The Conversions API sends lead and purchase events straight from your systems to Meta. It is the same feedback loop, set up at a more technical level, and it also fills gaps left by browser tracking on your website. Meta has made it easier for small businesses through integrations with tools like Zapier.",
            ],
          },
          {
            h: "You don't need an expensive system",
            p: [
              "Many of our clients start with a simple pipeline in a free CRM, or even a shared spreadsheet connected through Zapier or Make. What matters is that someone updates the status of every lead, every day. If nobody does, no tool will fix lead quality.",
            ],
          },
        ],
      },
      {
        h: "Should you use a landing page instead of a lead form?",
        p: [
          "Sometimes, yes. A landing page on your website is more effort to fill in than an instant form, which means fewer, more considered enquiries. It also lets you show reviews, photos of real jobs and pricing before someone enquires, and it keeps the lead data on your own site.",
          "For most Sydney service businesses we test both, and compare them on cost per booked job, not cost per lead. Meta now also offers campaigns that send each person to whichever of the two they are more likely to complete.",
        ],
        subs: [
          {
            h: "When an instant form is the better choice",
            p: [
              "Lower priced, urgent or simple services: a blocked drain, a carpet clean, a trial class. People want to enquire quickly from their phone, and fast follow-up matters more than a long sales page.",
            ],
          },
          {
            h: "When a landing page is the better choice",
            p: [
              "Higher priced or considered services like renovations, legal work, cosmetic treatments and B2B services. People want to see reviews, real photos and pricing before they enquire, and the extra effort of a website form filters out casual interest. Your landing page also needs to load fast on mobile and have the Meta Pixel and Conversions API set up so the campaign can learn from it.",
            ],
          },
        ],
      },
      {
        h: "How to tell if the campaign is actually working",
        p: [
          "Stop judging Facebook lead ads by the cost per lead in Ads Manager. Work out these three numbers each month instead:",
        ],
        list: [
          "Contact rate: the share of leads you actually spoke to. If it is low, check your speed of follow-up and whether you need phone verification.",
          "Booking rate: the share of contacted leads who booked a quote, a consult or a job.",
          "Cost per customer: total ad spend divided by the number of new paying customers from the campaign.",
        ],
        after: [
          "A campaign with $15 leads and a low contact rate can cost far more per customer than one with $45 leads that answer the phone. The second one is the one to scale.",
        ],
      },
      {
        h: "What not to do about fake leads",
        list: [
          "Do not delete the campaign and start from scratch every week. Each new campaign goes back into learning. Fix the form and targeting instead.",
          "Do not pay for a lead cleaning tool before you have tried the free form settings. Most small businesses do not need one.",
          "Do not buy lead lists or \"guaranteed leads\" packages to make up the numbers. They are rarely exclusive to you and can breach Australian spam and privacy rules when you contact them.",
          "Do not narrow your targeting to a tiny audience to keep out junk. It usually just raises costs. Use the form questions and the ad wording to filter instead.",
        ],
      },
      {
        h: "When to get help with your lead ads",
        p: [
          "If you are spending money on Facebook or Instagram lead ads and cannot say how many customers they brought in last month, that is the first thing to fix. At Social Boost Sydney we rebuild the instant form with the right type and questions, set up instant lead delivery and a simple follow-up process, connect your lead results back to Meta, and report on cost per customer rather than cost per lead. If your ad account itself is in trouble, read our guide on what to do when a [Meta ad account is restricted](/blog/meta-ad-account-restricted-australia/).",
          "We will not promise a fixed number of leads, because nobody honest can. What we can promise is that you will know exactly what each customer cost. See how we run [Facebook and Instagram ads](/services/facebook-instagram-ads/) for Sydney businesses, or [book a free lead ads review](/contact/) and we will look at your forms, targeting and follow-up with you.",
        ],
      },
    ],
    faqs: [
      {
        q: "Why are my Facebook leads fake?",
        a: "Most junk Facebook leads are real people who submitted an autofilled form too easily, or whose saved phone number and email are out of date. Some are curious people with no real intent, and a small share are spam. A Higher intent form, phone verification, qualifying questions and fast follow-up remove most of them.",
      },
      {
        q: "What is a Higher intent form on Facebook?",
        a: "Higher intent is an instant form type in Meta Ads Manager that adds a review step, so people check and confirm their details before submitting. It usually produces fewer leads at a higher cost per lead, but more of them are genuine.",
      },
      {
        q: "Can I make Facebook leads verify their phone number?",
        a: "In many ads accounts, yes. Meta has been rolling out SMS verification for instant forms, where people enter a one-time code before the form is sent. Look for it when you create a new form or under Quality filters. It is not yet available in every account.",
      },
      {
        q: "How quickly should I call a Facebook lead?",
        a: "As soon as possible, ideally within five minutes during business hours. People who fill in a form on their phone forget quickly, and many leads that look fake are simply people who were called too late.",
      },
      {
        q: "Are Facebook lead forms or landing pages better?",
        a: "Lead forms usually give a lower cost per lead, while landing pages often give fewer but more serious enquiries. The right answer depends on your service and price, so test both and compare the cost per booked job, not the cost per lead.",
      },
      {
        q: "Can Social Boost Sydney fix our Facebook lead quality?",
        a: "Yes. We review your instant forms, targeting and ad wording, rebuild the form with qualifying questions, set up instant lead delivery and follow-up, and connect lead results back to Meta so the campaign optimises for customers rather than form fills.",
      },
    ],
    related: ["/services/facebook-instagram-ads/", "/facebook-ads-bankstown/", "/facebook-ads-chatswood/", "/blog/rank-on-google-maps-without-a-shopfront/", "/blog/meta-ad-account-restricted-australia/", "/contact/"],
    sources: [
      { label: "Meta for Developers: lead ads forms and questions", url: "https://developers.facebook.com/docs/marketing-api/guides/lead-ads/forms-questions" },
      { label: "Jon Loomer: a guide to instant forms", url: "https://www.jonloomer.com/instant-forms/" },
      { label: "Jon Loomer: new Meta lead ads features (April 2025)", url: "https://www.jonloomer.com/11-new-meta-lead-ads-features/" },
      { label: "Social Media Today: Meta lead generation updates (October 2025)", url: "https://www.socialmediatoday.com/news/meta-lead-gen-updates-ai-targeting-verification-crm-expansion/804301/" },
      { label: "OAIC: Australian Privacy Principles", url: "https://www.oaic.gov.au/privacy/australian-privacy-principles" },
    ],
  },

  // ───────────────────────── Google Maps without a shopfront ─────────────────────────
  {
    slug: "rank-on-google-maps-without-a-shopfront",
    keyword: "rank on Google Maps without a shopfront",
    secondary: [
      "service area business Google Maps",
      "hide address on Google Business Profile",
      "home-based business Google Maps Sydney",
      "Google Business Profile service areas",
    ],
    title: "How to Rank on Google Maps Without a Shopfront in Sydney",
    metaDescription:
      "Work from home or out of a van? How Sydney service-area businesses set up a Google Business Profile, hide their address and still rank on Google Maps.",
    h1: "How to rank on Google Maps without a shopfront in Sydney",
    card: "Tradies, cleaners, mobile groomers and home-based businesses can show up on Google Maps without a shopfront. How to set up a service-area profile properly, and what actually moves you up the map.",
    intro:
      "You can rank on Google Maps without a shopfront by setting up your Google Business Profile as a service-area business: verify it with your real home or base address, hide that address, and list the Sydney suburbs you actually serve. From there, ranking comes down to the three things Google says it uses for local results (relevance, distance and prominence), so you need the right categories and services, steady reviews that mention jobs and suburbs, and a website with a page for each core service and area.",
    quick: {
      h: "The short version",
      items: [
        "Use your real home or base address to verify, then hide it. Never use a virtual office or PO box.",
        "Add up to 20 service areas, and keep them to where you really work.",
        "Pick the most accurate primary category and list every service you offer.",
        "Ask every happy customer for a review and reply to all of them.",
        "Build a website page for each main service and for each cluster of suburbs you serve.",
        "Expect to rank best near your base. Suburbs far away take more reviews and content to win.",
      ],
    },
    published: "2027-01-02",
    updated: "2027-01-02",
    readMins: 11,
    bannerAlt: "Illustration of a Google Maps style map with a service area shaded around a van, a hidden home address and a five star review card",
    featuredAlt: "How to rank on Google Maps without a shopfront in Sydney",
    serviceSlug: "local-seo",
    sections: [
      {
        h: "Who this guide is for",
        p: [
          "This is for any Sydney business that goes to the customer instead of the customer coming to you: plumbers, electricians, cleaners, pest controllers, mobile mechanics, dog groomers, removalists, gardeners, photographers, tutors who travel and anyone who runs a business from home. Google calls these service-area businesses.",
          "If customers do visit you, for example a home-based beauty studio with a separate entrance and set hours, you are a hybrid business. You can show your address and a service area. Most of this guide still applies.",
        ],
      },
      {
        h: "Step 1: set up the profile as a service-area business",
        p: [
          "Google's rule is simple: if you do not serve customers at your address, you must hide it. You still need a real address to verify the profile, because Google has to confirm the business exists. Your home address is fine. Google does not show a hidden address to the public.",
        ],
        figure: {
          src: "/blog/rank-on-google-maps-without-a-shopfront/service-area-business-vs-shopfront-profile.webp",
          alt: "Side by side comparison of a Google Business Profile for a shopfront business, which shows a street address and map pin, and a service-area business, which hides the address and shows a shaded service area",
          caption: "A shopfront shows its address. A service-area business verifies with its real address, hides it, and shows the areas it serves.",
          width: 1100,
          height: 540,
        },
        steps: [
          "Go to business.google.com and add your business, or search your business name in Google and open your existing profile.",
          "When asked if you have a location customers can visit, choose No (or turn off Show business address to customers if the profile already exists).",
          "Enter your real address for verification. It stays private.",
          "Add your service areas: suburbs, local government areas or regions you actually work in.",
          "Complete verification. Google now often asks for a short video showing your business signage, tools, vehicle or paperwork, so have those ready.",
        ],
        note: [
          "Do not use a virtual office, a PO box or mailbox at a remote location, or a friend's shop address to get a pin in a better suburb. Google's guidelines do not allow them, competitors report them, and it is one of the most common reasons we see Sydney profiles suspended. A co-working space only counts if you are staffed there during business hours with signage.",
        ],
      },
      {
        h: "Step 2: choose service areas that match where you really work",
        p: [
          "Google lets you add up to 20 service areas and suggests your overall area should not go beyond about two hours' drive from your base. In Sydney that could technically cover the whole city, but adding every suburb does not make you rank in every suburb. Service areas tell customers where you go. They are not a ranking shortcut.",
        ],
        list: [
          "List the suburbs and areas you actually want work from, closest first.",
          "Use larger areas where it makes sense: \"Inner West\", \"Northern Beaches\" or a council area like \"City of Parramatta\" covers many suburbs in one entry.",
          "Do not list areas you would turn down. A customer who sees their suburb and then gets told you don't go there is a lost review, or a bad one.",
        ],
      },
      {
        h: "Step 3: categories, services and business name",
        p: [
          "Relevance is the first thing Google looks at: does your profile match what the person searched for? Your primary category carries the most weight, so pick the one that describes your main money-making service (\"Plumber\", not \"Contractor\"). Add secondary categories only for services you really offer.",
          "Then fill in the Services section with every job you do, using the words customers search for: \"blocked drain\", \"hot water system repair\", \"end of lease cleaning\". Add a short description to each.",
          "Keep your business name exactly as it appears on your van, invoices and ABN registration. Adding suburbs or keywords to the name (\"Bob's Plumbing Parramatta Emergency Plumber 24/7\") breaks Google's guidelines and is a common trigger for suspension.",
        ],
      },
      {
        h: "Step 4: reviews are what move you up the map",
        p: [
          "Prominence is Google's word for how well known and trusted you are. For a service-area business the biggest lever is reviews: how many you have, how recent they are, how good they are and what they say.",
        ],
        list: [
          "Ask every happy customer, every time, with a direct review link sent by SMS the same day as the job.",
          "Ask them to mention the job and suburb in their own words, for example \"fixed our hot water in Ryde\". Don't write the review for them.",
          "Reply to every review, good and bad, within a few days. Mention the service naturally in your reply.",
          "Never pay for reviews, offer discounts for them, or only ask customers you know are happy while screening out others. Google's policies ban incentivised reviews and the ACCC has taken action against fake and manipulated reviews in Australia.",
        ],
        after: [
          "A steady flow of reviews matters more than a big burst. Five new reviews a month, every month, does more for your map rankings than fifty in a week followed by nothing.",
        ],
      },
      {
        h: "Step 5: keep the profile active with photos and posts",
        p: [
          "Service-area businesses can't rely on street view or a shop photo, so your own photos do the work. Upload real job photos regularly: before and after shots, your team in uniform, your branded vehicle, finished work in recognisable Sydney settings. Don't use stock images.",
          "Google Business Profile posts are a simple way to show you are active. A short post every week or two about a recent job, a seasonal tip or an offer is enough. Keep your hours and phone number correct, and answer messages quickly if you have messaging turned on.",
        ],
      },
      {
        h: "Step 6: make your website back up your profile",
        p: [
          "Your Google Business Profile and your website work together. Google links them, and a strong website is one of the clearest signals that your business is real and relevant for the suburbs you serve.",
        ],
        subs: [
          {
            h: "Service pages",
            p: [
              "Give each main service its own page, such as Blocked drains, Hot water repairs and Gas fitting, with real photos, what the job involves, rough pricing and your service area. Link your profile's website button to the most important one, usually your home page or main service page.",
            ],
          },
          {
            h: "Suburb and area pages",
            p: [
              "Build area pages for the suburb clusters you serve, with genuinely local content: jobs you have done there, common problems in that area's housing, travel times and call-out details. Don't copy the same page twenty times and swap the suburb name; Google treats that as low-value doorway content.",
            ],
          },
          {
            h: "Consistent business details and schema",
            p: [
              "Show your business name and phone number the same way on the website as on your profile. For a service-area business you don't need to publish your home address on the site. Add LocalBusiness schema with your service areas listed and a link to your profile.",
              "Consistent listings on other sites also help: Yellow Pages, True Local, hipages, Oneflare, Word of Mouth, industry associations and your local chamber of commerce. Keep your business name and phone number the same everywhere.",
            ],
          },
        ],
      },
      {
        h: "Be realistic about distance",
        figure: {
          src: "/blog/rank-on-google-maps-without-a-shopfront/google-maps-ranking-factors-relevance-distance-prominence.webp",
          alt: "Infographic of Google's three local ranking factors for a service-area business: relevance from categories and services, distance from your hidden base, and prominence from reviews and your website",
          caption: "Google ranks local results on relevance, distance and prominence. You control two of the three.",
          width: 1100,
          height: 530,
        },
        p: [
          "Distance is the one ranking factor you can't change. Google still knows where your verified base is, even when it is hidden, and for most searches it favours businesses close to the person searching. In our experience a service-area business ranks most easily in the map results around its base, and it takes more reviews, a stronger website and more local content to show up further away.",
          "That is why many tradies find they rank well in their home suburb and the next few, then drop off. For the areas further out, your website's area pages, Google Ads and well run Facebook and Instagram lead campaigns can bring in work that the map pack won't (if you have tried lead ads before and got junk, read [how to stop fake leads from Facebook lead ads](/blog/facebook-lead-ads-fake-leads/)). It is also why you should never try to get around distance with a fake address: the suspension risk is not worth it.",
        ],
      },
      {
        h: "Common mistakes that hold service-area businesses back",
        list: [
          "Showing a home address publicly when customers don't visit. It breaks Google's guidelines and puts your privacy at risk.",
          "Two profiles for the same business, for example one for each partner or an old one nobody can access. Merge or remove duplicates. If an old agency set up yours, read [how to get your Facebook Page and Google Business Profile back from an agency](/blog/get-facebook-page-back-from-agency/).",
          "A primary category that is too broad, or dozens of categories for services you barely do.",
          "No reviews in the past six months.",
          "A website with a single page that lists every suburb in Sydney in the footer.",
          "Changing the business name, address and categories often. Each big edit can trigger re-verification.",
        ],
      },
      {
        h: "When to get help",
        p: [
          "If your profile is verified but you can't find yourself on Google Maps for your main service in your own suburb, something in the setup is usually wrong, and it is often quick to fix. At Social Boost Sydney our [local SEO service](/services/local-seo/) covers the full picture for service-area businesses: profile setup and categories, service areas, a review request process, photos and posts, service and area pages on your website, and consistent listings.",
          "We won't promise you the number one spot on the map, because Google decides that and distance plays a part. We will show you exactly where you rank now, suburb by suburb, and what is holding you back. [Book a free Google Maps check](/contact/) and we will send you the results, even if you decide to do the work yourself.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can I be on Google Maps without a shop or office?",
        a: "Yes. Set up your Google Business Profile as a service-area business. You verify it with your real home or base address, hide that address, and show the suburbs you serve instead. Your business appears on Google Maps and in local results with a shaded service area instead of a pin.",
      },
      {
        q: "Will customers see my home address on Google?",
        a: "Not if you hide it. When you turn off Show business address to customers, Google uses the address only for verification and ranking, and the public sees your service area instead. If you don't serve customers at home, Google requires you to hide it.",
      },
      {
        q: "Can I use a virtual office or PO box for Google Business Profile?",
        a: "No. Google's guidelines say virtual offices, and PO boxes or mailboxes at remote locations, are not acceptable as a business location, and profiles using them are often suspended. Use your real base address and hide it instead.",
      },
      {
        q: "How many service areas can I add on Google Business Profile?",
        a: "Up to 20. Google also suggests your overall service area should not extend more than about two hours' drive from your base. Adding more areas does not make you rank in them, so list the areas you really serve.",
      },
      {
        q: "Why don't I show up on Google Maps in suburbs I serve?",
        a: "Distance from your base is a big factor for map results, so most service-area businesses rank best close to home. To show up further away you need more reviews, a website with useful pages for those areas, and strong relevance for the service. Google Ads can cover areas the map results won't.",
      },
      {
        q: "Can Social Boost Sydney help my business rank on Google Maps?",
        a: "Yes. Our local SEO service sets up and optimises your Google Business Profile as a service-area business, builds a review process, adds service and area pages to your website and tracks your map rankings suburb by suburb.",
      },
    ],
    related: ["/services/local-seo/", "/seo-mosman/", "/seo-consultant-bella-vista/", "/blog/facebook-lead-ads-fake-leads/", "/blog/get-facebook-page-back-from-agency/", "/contact/"],
    sources: [
      { label: "Google: Manage your service area for a Business Profile", url: "https://support.google.com/business/answer/10514137" },
      { label: "Google: Guidelines for representing your business", url: "https://support.google.com/business/answer/3038177" },
      { label: "Google: How to improve your local ranking", url: "https://support.google.com/business/answer/7091" },
      { label: "ACCC: Online reviews must be genuine", url: "https://www.accc.gov.au/business/selling-products-and-services/small-business-toolkit/misleading-conduct-and-advertising/online-reviews-must-be-genuine" },
    ],
  },
];

export const blogPath = (p: { slug: string }) => `/blog/${p.slug}/`;
export const featuredImage = (p: { slug: string }) => `/blog/${p.slug}/featured.png`;
