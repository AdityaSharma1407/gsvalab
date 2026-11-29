export type GuideCategory =
  | "PDF"
  | "Images & Media"
  | "Home & Everyday"
  | "Developer & Time"
  | "Privacy";

export interface GuideSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface GuideCta {
  label: string;
  description: string;
  url: string;
  host: "tools.gsvalab.com" | "home.gsvalab.com";
  secondaryLabel?: string;
  secondaryUrl?: string;
}

export interface Guide {
  slug: string;
  title: string;
  metaTitle: string;
  description: string;
  category: GuideCategory;
  publishedAt: string;
  readTime: string;
  lead: string;
  cta: GuideCta;
  sections: GuideSection[];
}

export const GUIDE_CATEGORIES: GuideCategory[] = [
  "PDF",
  "Images & Media",
  "Home & Everyday",
  "Developer & Time",
  "Privacy",
];

export const GUIDES: Guide[] = [
  {
    slug: "protect-split-and-edit-pdfs-without-cloud-uploads",
    title: "How to Protect, Split, and Edit PDFs Without Cloud Uploads",
    metaTitle: "Protect, Split & Edit PDFs Locally | GSVA Lab",
    description:
      "Learn how to password-protect, split, and annotate sensitive PDF documents directly in your browser without uploading files to third-party servers.",
    category: "PDF",
    publishedAt: "2026-11-18",
    readTime: "4 min read",
    lead: "Contracts, tax returns, and onboarding packets often need quick edits before you send them. Uploading those documents to random web converters introduces unnecessary risk when modern browsers can process PDFs locally.",
    cta: {
      label: "Open Protect PDF",
      description:
        "Encrypt PDFs with a password in browser memory—zero server uploads or watermarks.",
      url: "https://tools.gsvalab.com/pdf/protect-pdf",
      host: "tools.gsvalab.com",
      secondaryLabel: "Try Split PDF",
      secondaryUrl: "https://tools.gsvalab.com/pdf/split-pdf",
    },
    sections: [
      {
        heading: "Why local PDF processing matters for sensitive records",
        paragraphs: [
          "Most free PDF websites operate on a simple trade: you upload your document to a remote bucket, a backend worker runs a command-line utility, and you download the result. Even when a service promises automatic deletion after an hour, your file still traverses the public internet, hits third-party storage, and may pass through logging pipelines.",
          "Client-side PDF tools invert that model. Using WebAssembly and the browser's File API, the entire document is read into local RAM inside your active tab. No network request carries your pages, signatures, or metadata.",
        ],
      },
      {
        heading: "Splitting multi-page packets cleanly",
        paragraphs: [
          "When you only need pages 4 through 9 of a 40-page scan, extracting a clean subset keeps email attachments small and prevents recipients from seeing unrelated sections. With the browser-based Split PDF utility, you can isolate exact page ranges or burst every page into individual files.",
        ],
        bullets: [
          "Select contiguous ranges such as 1–3 for executive summaries or signature pages.",
          "Extract single pages out of scanned receipts or invoices without re-printing.",
          "Verify page counts immediately before downloading the new PDF.",
        ],
      },
      {
        heading: "Adding password protection and quick edits",
        paragraphs: [
          "Before emailing financial statements or HR forms, encrypting the file with a strong password ensures that an intercepted attachment cannot be opened casually. Pair password protection with a dedicated PDF editor when you need to reorder pages, fill forms, or clean up annotations.",
          "If you also need to shrink a high-DPI scan before sending, run it through Compress PDF or extract embedded graphics with Extract Image From PDF—every step stays inside the same zero-upload workflow.",
        ],
      },
      {
        heading: "Practical checklist before sharing any PDF",
        paragraphs: [
          "A fast three-step routine keeps your documents compact and private: first split out unnecessary pages, second apply any redactions or form edits using the PDF Editor, and third lock the final output with Protect PDF. You keep full custody of the file from start to finish.",
        ],
      },
    ],
  },
  {
    slug: "lossless-png-compression-for-faster-web-pages",
    title: "Lossless PNG Compression for Crisp UI Screenshots and Assets",
    metaTitle: "Lossless PNG Compression Guide | GSVA Lab",
    description:
      "Reduce PNG file sizes for UI screenshots, icons, and documentation without sacrificing razor-sharp edges or alpha transparency.",
    category: "Images & Media",
    publishedAt: "2026-11-16",
    readTime: "4 min read",
    lead: "PNG is the gold standard for UI screenshots, diagrams, and transparent logos, but raw exports from macOS, Windows, or Figma are routinely two to four times larger than they need to be.",
    cta: {
      label: "Open Compress PNG",
      description:
        "Shrink PNG screenshots and transparent assets in your browser with zero quality loss.",
      url: "https://tools.gsvalab.com/png/compress-png",
      host: "tools.gsvalab.com",
      secondaryLabel: "Convert JPG to PNG",
      secondaryUrl: "https://tools.gsvalab.com/png/convert-jgp-to-png",
    },
    sections: [
      {
        heading: "Why raw PNGs are so heavy",
        paragraphs: [
          "Screen capture utilities prioritize speed over file size. When you snap a Retina screenshot, the OS writes an uncompressed or lightly deflated 32-bit RGBA bitmap along with color profiles and ancillary chunks. For documentation sites, changelogs, and SaaS landing pages, those extra megabytes directly hurt Largest Contentful Paint.",
          "Unlike JPEG, PNG uses lossless DEFLATE compression. Optimizing a PNG means finding better filter predictors per scanline, stripping redundant metadata chunks, and optionally quantizing near-identical alpha shades when appropriate.",
        ],
      },
      {
        heading: "When to keep PNG vs. switching formats",
        paragraphs: [
          "Not every image belongs in PNG. Knowing when to compress a PNG and when to convert it saves significant bandwidth without degrading visual fidelity.",
        ],
        bullets: [
          "Keep PNG for crisp typography, UI screenshots, line art, and sharp alpha-channel cutouts.",
          "Switch to WebP or JPG for dense photography where lossy compression is invisible to the human eye.",
          "Use Convert JPG to PNG only when an upstream workflow strictly requires an alpha-capable PNG container.",
        ],
      },
      {
        heading: "Running compression locally in seconds",
        paragraphs: [
          "With GSVA Tools Compress PNG, you drop your screenshots into the browser and inspect the byte savings immediately. Because the encoder runs locally on your CPU, batch-optimizing product screenshots before committing them to Git takes seconds and never exposes unreleased UI designs to an external server.",
        ],
      },
    ],
  },
  {
    slug: "converting-images-to-jpg-and-webp-for-web-performance",
    title: "Converting Images to JPG and WebP Without Losing Visual Detail",
    metaTitle: "Convert Images to JPG & WebP | GSVA Lab",
    description:
      "Choose between JPG and WebP for photography and web assets, and convert batches locally in your browser without watermarks.",
    category: "Images & Media",
    publishedAt: "2026-11-14",
    readTime: "4 min read",
    lead: "Shipping unoptimized PNGs or HEIC photos to the web slows down every visitor. Converting photographic assets to JPG or WebP cuts payload sizes by 60 to 85 percent while keeping visual detail intact.",
    cta: {
      label: "Open Convert to JPG",
      description:
        "Convert PNG, WebP, or camera images to clean JPGs directly in your browser.",
      url: "https://tools.gsvalab.com/converters/convert-to-jpg",
      host: "tools.gsvalab.com",
      secondaryLabel: "Open Convert to WebP",
      secondaryUrl: "https://tools.gsvalab.com/converters/convert-to-webp",
    },
    sections: [
      {
        heading: "JPG vs. WebP: picking the right target",
        paragraphs: [
          "JPG remains universally compatible with legacy email clients, print portals, and government upload forms that reject modern formats. If a portal asks for a JPEG under 2 MB, converting to JPG is the safest path.",
          "WebP, on the other hand, is supported by every modern browser and typically delivers 25 to 35 percent smaller files than JPG at equivalent perceptual quality. It also supports alpha transparency, making it ideal for hero illustrations and product cards.",
        ],
      },
      {
        heading: "Avoiding common conversion artifacts",
        paragraphs: [
          "Converting an image with a transparent background to JPG replaces transparency with a solid fill, because JPG has no alpha channel. Before converting logos or stickers, check whether you actually need WebP or PNG instead.",
        ],
        bullets: [
          "Target 80–85% quality for JPG photographs to avoid blockiness around high-contrast edges.",
          "Resize oversized 4000px camera exports before converting so you are not encoding invisible pixels.",
          "Keep an original master copy before running repeated lossy re-encodes.",
        ],
      },
      {
        heading: "Zero-upload conversion workflow",
        paragraphs: [
          "Using GSVA Tools Convert to JPG and Convert to WebP, your browser decodes the source canvas locally and writes the new bitstream directly to disk. There are no daily file caps, no account walls, and no watermarks stamped onto your exports.",
        ],
      },
    ],
  },
  {
    slug: "turn-short-screen-recordings-into-lightweight-gifs",
    title: "Turning Screen Recordings Into Lightweight GIFs for Docs and PRs",
    metaTitle: "Video to GIF for Docs & Pull Requests | GSVA Lab",
    description:
      "Convert MP4 and WebM screen recordings into crisp, lightweight animated GIFs for GitHub pull requests, READMEs, and product changelogs.",
    category: "Images & Media",
    publishedAt: "2026-11-12",
    readTime: "4 min read",
    lead: "A five-second looping GIF inside a pull request or support ticket explains a UI interaction faster than three paragraphs of text. The trick is keeping the file small enough to load instantly.",
    cta: {
      label: "Open Video to GIF",
      description:
        "Convert MP4 or WebM recordings into smooth animated GIFs in your browser.",
      url: "https://tools.gsvalab.com/converters/video-to-gif",
      host: "tools.gsvalab.com",
      secondaryLabel: "Trim Video First",
      secondaryUrl: "https://tools.gsvalab.com/video/trim",
    },
    sections: [
      {
        heading: "Why raw video-to-GIF exports bloat",
        paragraphs: [
          "GIF was designed in 1987 with a 256-color palette per frame and no inter-frame motion compensation like H.264. If you feed a full-resolution 60 fps screen recording straight into a naive converter, you end up with a 35 MB file that stalls GitHub's previewer.",
          "Trimming dead air and tuning frame rate are the two highest-leverage steps you can take before exporting.",
        ],
      },
      {
        heading: "Three rules for crisp, compact GIFs",
        paragraphs: [
          "Follow this lightweight checklist whenever you turn a product demo into a GIF:",
        ],
        bullets: [
          "Trim first: cut the clip down to the exact 3 to 8 seconds that demonstrate the behavior.",
          "Cap frame rate at 10–15 fps: UI transitions look smooth at 12 fps while cutting frame count by 75% compared to 60 fps.",
          "Scale down width: 720px to 960px wide is plenty for documentation and issue trackers.",
        ],
      },
      {
        heading: "Keeping unreleased features private",
        paragraphs: [
          "Screen recordings of internal dashboards or pre-launch prototypes shouldn't be uploaded to random cloud converters. GSVA Tools Video to GIF processes frames locally in your browser, so your footage never leaves your workstation.",
        ],
      },
    ],
  },
  {
    slug: "adjusting-audio-speed-and-trimming-clips-in-browser",
    title: "Adjusting Audio Speed and Trimming Clips Right in Your Browser",
    metaTitle: "Change Audio Speed & Trim Clips | GSVA Lab",
    description:
      "Speed up voice memos, slow down language lessons, and trim podcast intros directly in your browser without installing heavy DAW software.",
    category: "Images & Media",
    publishedAt: "2026-11-10",
    readTime: "4 min read",
    lead: "Sometimes you just need to trim 12 seconds of silence off a voice note or slow down a dense lecture recording—not boot a gigabyte-sized digital audio workstation.",
    cta: {
      label: "Open Change Audio Speed",
      description:
        "Adjust audio playback tempo and export clean clips locally in your browser.",
      url: "https://tools.gsvalab.com/audio/change-speed",
      host: "tools.gsvalab.com",
      secondaryLabel: "Open Trim Audio",
      secondaryUrl: "https://tools.gsvalab.com/audio/trim",
    },
    sections: [
      {
        heading: "Practical uses for browser audio editing",
        paragraphs: [
          "Podcasters, language learners, musicians, and researchers frequently work with short MP3 or WAV files that need one surgical adjustment. Slowing an interview down to 0.85x makes rapid speech easier to transcribe, while bumping a rambling meeting recording to 1.25x saves time on review.",
          "Because the Web Audio API and browser media codecs handle decoding natively, lightweight edits happen in seconds without installing plugins or creating accounts.",
        ],
      },
      {
        heading: "Combining trim, speed, and merge",
        paragraphs: [
          "A clean workflow pairs focused single-purpose tools instead of bloated menus:",
        ],
        bullets: [
          "Use Trim Audio to remove false starts, microphone bumps, or trailing room noise.",
          "Use Change Audio Speed to set an exact multiplier for study or pacing.",
          "Use Extract Audio if your source file is an MP4 video and you only need the soundtrack.",
        ],
      },
      {
        heading: "Private voice notes stay private",
        paragraphs: [
          "Client interviews, medical dictations, and internal standups contain sensitive spoken information. Processing audio locally in browser memory guarantees that your recordings are never stored or transcribed on an external server.",
        ],
      },
    ],
  },
  {
    slug: "generating-high-entropy-passwords-and-bcrypt-hashes",
    title: "Generating High-Entropy Passwords and Bcrypt Hashes Safely",
    metaTitle: "Password & Bcrypt Hash Guide | GSVA Lab",
    description:
      "Generate cryptographically strong passwords and test bcrypt hashes locally in your browser without exposing secrets over the network.",
    category: "Developer & Time",
    publishedAt: "2026-11-08",
    readTime: "4 min read",
    lead: "Never paste a real password or production API secret into a website that sends it to a backend endpoint. Cryptographic generation and hashing belong strictly on the client.",
    cta: {
      label: "Open Password Generator",
      description:
        "Create high-entropy passwords using the browser's Web Crypto API with zero network calls.",
      url: "https://tools.gsvalab.com/string/password-generator",
      host: "tools.gsvalab.com",
      secondaryLabel: "Open Bcrypt Tool",
      secondaryUrl: "https://tools.gsvalab.com/string/bcrypt",
    },
    sections: [
      {
        heading: "Why length beats clever character substitutions",
        paragraphs: [
          "Replacing 'e' with '3' or 'a' with '@' barely slows modern GPU cracking rigs, which test billions of common mangled dictionary words per second. True resistance comes from uniform randomness and length.",
          "A 16-character password drawn uniformly from uppercase, lowercase, digits, and symbols provides roughly 104 bits of entropy—far beyond brute-force reach. For master vaults or database credentials, 20 to 24 characters gives effortless headroom.",
        ],
      },
      {
        heading: "When to use bcrypt in development",
        paragraphs: [
          "While passwords are for humans and password managers, applications must never store plaintext credentials. Bcrypt remains a battle-tested adaptive hashing function because its cost factor (work factor) lets you scale CPU time as hardware gets faster.",
        ],
        bullets: [
          "Use a cost factor of 10 to 12 for interactive logins so verification takes ~100–250ms.",
          "Never strip the salt—bcrypt embeds the random 128-bit salt directly in the output string.",
          "Use a local client-side Bcrypt generator when seeding staging databases or verifying test fixtures.",
        ],
      },
      {
        heading: "Zero-trust generation in browser memory",
        paragraphs: [
          "Both GSVA Tools Password Generator and Bcrypt Hash Generator execute inside your browser tab. Your generated secrets never touch a server log, analytics beacon, or database.",
        ],
      },
    ],
  },
  {
    slug: "converting-hours-and-minutes-to-decimal-time-for-billing",
    title: "Converting Hours and Minutes to Decimal Time for Accurate Billing",
    metaTitle: "Time to Decimal for Billing | GSVA Lab",
    description:
      "Convert HH:MM:SS work logs into decimal hours for invoices, payroll spreadsheets, and project tracking without rounding errors.",
    category: "Developer & Time",
    publishedAt: "2026-11-06",
    readTime: "4 min read",
    lead: "If you worked 2 hours and 45 minutes and type 2.45 into an invoice, you just underbilled yourself by 30 percent of an hour. Converting base-60 clock time to base-10 decimals eliminates payroll friction.",
    cta: {
      label: "Open Time to Decimal",
      description:
        "Convert hours, minutes, and seconds into exact decimal hours in one click.",
      url: "https://tools.gsvalab.com/time/convert-time-to-decimal",
      host: "tools.gsvalab.com",
      secondaryLabel: "Time Between Dates",
      secondaryUrl: "https://tools.gsvalab.com/time/time-between-dates",
    },
    sections: [
      {
        heading: "The base-60 vs. base-10 trap",
        paragraphs: [
          "Clocks count 60 minutes per hour, whereas accounting software, spreadsheets, and hourly rates operate in base-10 decimals. Forty-five minutes is three-quarters of an hour (0.75), not 0.45. Similarly, 15 minutes is 0.25 and 20 minutes is 0.333.",
          "Across a 40-hour week with dozens of client tasks, manual mental rounding creates compounding discrepancies that either shortchange freelancers or trigger client questions.",
        ],
      },
      {
        heading: "Common minute-to-decimal benchmarks",
        paragraphs: [
          "Knowing a few anchor values helps sanity-check timesheets at a glance:",
        ],
        bullets: [
          "6 minutes = 0.10 hours (standard tenth-of-an-hour legal billing increment)",
          "15 minutes = 0.25 hours",
          "30 minutes = 0.50 hours",
          "45 minutes = 0.75 hours",
        ],
      },
      {
        heading: "Pairing decimal conversion with date math",
        paragraphs: [
          "When reconciling sprint durations or retainer windows, pair Convert Time to Decimal with Time Between Dates and Unix Timestamp conversion. Every calculation runs instantaneously in the browser with zero sign-up required.",
        ],
      },
    ],
  },
  {
    slug: "cleaning-csv-files-and-converting-to-json-locally",
    title: "Cleaning CSV Exports and Converting Them to JSON Locally",
    metaTitle: "Clean CSV & Convert to JSON Locally | GSVA Lab",
    description:
      "Fix messy CSV delimiters, transpose columns, deduplicate rows, and convert tabular exports into clean JSON directly in your browser.",
    category: "Developer & Time",
    publishedAt: "2026-11-04",
    readTime: "4 min read",
    lead: "CRM exports, Stripe reports, and survey downloads rarely arrive in the exact shape your script expects. Fixing delimiters and converting CSV to JSON locally keeps customer records off third-party servers.",
    cta: {
      label: "Open CSV to JSON",
      description:
        "Transform CSV spreadsheets into structured JSON arrays locally in your browser.",
      url: "https://tools.gsvalab.com/csv/csv-to-json",
      host: "tools.gsvalab.com",
      secondaryLabel: "Transpose CSV",
      secondaryUrl: "https://tools.gsvalab.com/csv/transpose-csv",
    },
    sections: [
      {
        heading: "Why spreadsheet exports break pipelines",
        paragraphs: [
          "Real-world CSVs come with European semicolons instead of commas, ragged rows missing trailing columns, or duplicated header lines. Pasting customer emails or financial rows into a random online converter is a compliance headache.",
          "With browser-based CSV utilities, the entire parse-and-transform cycle runs in local JavaScript memory.",
        ],
      },
      {
        heading: "A clean four-step data prep pipeline",
        paragraphs: [
          "Before importing a dataset into an API or frontend app, run through these quick checks:",
        ],
        bullets: [
          "Detect ragged lines with Find Incomplete CSV Records so missing fields don't shift columns.",
          "Normalize delimiters using Change CSV Separator if your file uses tabs or semicolons.",
          "Flip wide tables into tall records with Transpose CSV when needed.",
          "Convert the verified table with CSV to JSON, then format or inspect it in JSON Prettify.",
        ],
      },
      {
        heading: "Built for developers and analysts",
        paragraphs: [
          "Whether you are seeding a local prototype or cleaning a one-off export, having dedicated CSV, JSON, XML, and Text utilities in one fast interface saves you from writing throwaway scripts.",
        ],
      },
    ],
  },
  {
    slug: "how-much-paint-do-you-need-for-a-room",
    title: "How Much Paint Do You Actually Need for a Room? (No Guesswork)",
    metaTitle: "How Much Paint Do You Need? | GSVA Lab",
    description:
      "Calculate exact paint gallons or liters for walls and ceilings by subtracting doors and windows and factoring in coat count.",
    category: "Home & Everyday",
    publishedAt: "2026-11-02",
    readTime: "4 min read",
    lead: "Buying one gallon too few forces an extra hardware store trip mid-roll, while buying two gallons too many leaves half-full cans cluttering the garage for years. A quick area calculation solves both.",
    cta: {
      label: "Open Paint Calculator",
      description:
        "Calculate wall area, subtract doors and windows, and get exact gallon/liter estimates on home.gsvalab.com.",
      url: "https://home.gsvalab.com/paint-calculator",
      host: "home.gsvalab.com",
    },
    sections: [
      {
        heading: "The simple math behind wall coverage",
        paragraphs: [
          "Start by measuring the perimeter of the room (add all four wall widths together) and multiplying by the ceiling height. That gives your gross wall area in square feet or square meters.",
          "Next, subtract standard openings so you don't over-order: a typical interior door is roughly 20–21 sq ft, and a standard window averages 12–15 sq ft. Multiply the net paintable area by the number of coats—usually two coats for a clean color change, or three when covering dark tones.",
        ],
      },
      {
        heading: "Factors that change real-world spread rates",
        paragraphs: [
          "Most interior latex paints advertise 350 to 400 square feet per gallon per coat on smooth, primed drywall. Real-world coverage drops when:",
        ],
        bullets: [
          "Painting porous surfaces like raw drywall, brick, or heavy orange-peel texture.",
          "Making a dramatic light-to-dark or dark-to-light color shift without tinted primer.",
          "Using deep-base or ultra-pure white paints that require an extra finish coat.",
        ],
      },
      {
        heading: "Save your room dimensions locally",
        paragraphs: [
          "The GSVA Home Paint Calculator runs completely in your browser and saves your inputs in local storage, making it easy to compare one-coat vs. two-coat totals while standing in the paint aisle.",
        ],
      },
    ],
  },
  {
    slug: "estimating-concrete-and-gravel-for-patios-and-slabs",
    title: "Estimating Concrete and Gravel Base for Patios and Slabs",
    metaTitle: "Concrete & Gravel Slab Estimator | GSVA Lab",
    description:
      "Calculate cubic yards, 80-lb concrete bags, and compacted gravel sub-base volume for patios, walkways, and shed pads.",
    category: "Home & Everyday",
    publishedAt: "2026-10-30",
    readTime: "4 min read",
    lead: "Concrete is unforgiving if you run short halfway through a pour, and a proper compacted gravel base is what keeps a patio from heaving after its first winter freeze.",
    cta: {
      label: "Open Concrete Calculator",
      description:
        "Compute cubic yards, cubic meters, and bag counts on home.gsvalab.com.",
      url: "https://home.gsvalab.com/concrete-calculator",
      host: "home.gsvalab.com",
      secondaryLabel: "Open Gravel Calculator",
      secondaryUrl: "https://home.gsvalab.com/gravel-calculator",
    },
    sections: [
      {
        heading: "Measuring slab volume accurately",
        paragraphs: [
          "Concrete volume is length × width × thickness, converted to cubic yards (divide cubic feet by 27). A standard residential patio or walkway is 4 inches thick (0.333 feet), while driveway aprons or heavy shed pads typically step up to 5 or 6 inches.",
          "Always add a 5 to 10 percent overage buffer for uneven subgrade depth and minor spillage inside the forms.",
        ],
      },
      {
        heading: "Bags vs. ready-mix truck delivery",
        paragraphs: [
          "Knowing your total cubic yards immediately tells you whether to mix bags or call a ready-mix truck:",
        ],
        bullets: [
          "One 80-lb bag of premixed concrete yields roughly 0.60 cubic feet (about 45 bags per cubic yard).",
          "Projects under 0.5 cubic yards (post footings, small pads) are manageable with bagged mix.",
          "Anything over 1 cubic yard is usually faster, cheaper, and more uniform with ready-mix delivery.",
        ],
      },
      {
        heading: "Don't forget the compacted gravel sub-base",
        paragraphs: [
          "Before pouring concrete or laying pavers, a 4-inch compacted crushed-stone base promotes drainage and prevents settling. Use the GSVA Home Gravel Calculator alongside the Concrete Calculator to order both materials in tons or cubic yards with confidence.",
        ],
      },
    ],
  },
  {
    slug: "tile-wastage-fencing-and-mulch-planning-guide",
    title: "Planning Tile Wastage, Fencing, and Mulch Without Over-Ordering",
    metaTitle: "Tile Wastage, Fencing & Mulch Guide | GSVA Lab",
    description:
      "Plan tile overage percentages for straight vs. diagonal layouts, count fence posts and pickets, and estimate yard mulch depth.",
    category: "Home & Everyday",
    publishedAt: "2026-10-28",
    readTime: "4 min read",
    lead: "Renovation budgets leak money in two places: paying rush shipping for three missing boxes of tile from a discontinued dye lot, or hauling leftover pallets back to the yard.",
    cta: {
      label: "Open Tile Wastage Calculator",
      description:
        "Calculate exact tile counts with layout wastage buffers on home.gsvalab.com.",
      url: "https://home.gsvalab.com/tile-wastage-calculator",
      host: "home.gsvalab.com",
      secondaryLabel: "Open Fencing Calculator",
      secondaryUrl: "https://home.gsvalab.com/fencing-calculator",
    },
    sections: [
      {
        heading: "Choosing the right tile wastage percentage",
        paragraphs: [
          "Tile wastage depends heavily on room geometry and pattern. A simple grid layout in a rectangular room wastes far less material than a 45-degree diagonal or herringbone pattern with angled edge cuts.",
        ],
        bullets: [
          "10% wastage: standard straight-lay grid in square or rectangular rooms.",
          "15% wastage: offset brick patterns, large-format tiles, or rooms with alcoves and islands.",
          "20% wastage: diagonal, herringbone, or chevron layouts with frequent perimeter cuts.",
        ],
      },
      {
        heading: "Counting fence posts, rails, and pickets",
        paragraphs: [
          "A fence estimate is more than total linear feet divided by panel width. You have to account for one extra end post per run, corner posts, gate openings, and two to three horizontal rails per bay. The GSVA Home Fencing Calculator breaks down posts, rails, and pickets automatically.",
        ],
      },
      {
        heading: "Getting garden mulch depth right",
        paragraphs: [
          "For landscaping beds, 2 to 3 inches of mulch suppresses weeds without suffocating plant roots. One cubic yard covers roughly 162 square feet at 2 inches deep, or 108 square feet at 3 inches deep—you can verify exact bags or bulk yards with the Mulch Calculator.",
        ],
      },
    ],
  },
  {
    slug: "why-client-side-browser-utilities-are-safer-than-cloud-tools",
    title: "Why 100% Client-Side Browser Utilities Are Safer Than Cloud Tools",
    metaTitle: "Why Client-Side Browser Tools Are Safer | GSVA Lab",
    description:
      "Understand how client-side WebAssembly and browser APIs eliminate server uploads, data retention risks, and account walls across GSVA Lab.",
    category: "Privacy",
    publishedAt: "2026-11-20",
    readTime: "5 min read",
    lead: "Every time you upload a PDF, image, CSV, or renovation plan to a cloud utility, you surrender custody of that data. Modern browsers are fast enough to do the work on your own machine instead.",
    cta: {
      label: "Explore GSVA Tools",
      description:
        "133+ zero-upload file, media, and developer utilities running locally in your browser.",
      url: "https://tools.gsvalab.com",
      host: "tools.gsvalab.com",
      secondaryLabel: "Explore Home Tools",
      secondaryUrl: "https://home.gsvalab.com",
    },
    sections: [
      {
        heading: "The hidden cost of 'free' cloud converters",
        paragraphs: [
          "Traditional online utilities route every file through a remote server. Even reputable services incur bandwidth and storage costs, which often leads to strict file-size caps, login walls, rate limits, or aggressive ad-supported waiting queues.",
          "Worse, once a file leaves your device, you cannot independently verify whether it was cached by a CDN, logged in an error trace, or retained in a backup snapshot.",
        ],
      },
      {
        heading: "How GSVA Lab's zero-server architecture works",
        paragraphs: [
          "Across both tools.gsvalab.com and home.gsvalab.com, computation happens inside your browser tab using standard Web APIs—Canvas, Web Audio, Web Crypto, WebAssembly, and localStorage:",
        ],
        bullets: [
          "Zero file uploads: PDFs, PNGs, videos, and CSVs stay in local RAM and never cross the network.",
          "Zero database or account lock-in: Home calculator inputs persist only in your browser's localStorage.",
          "Instant execution: No upload progress bars or server queues—speed is limited only by your own CPU.",
        ],
      },
      {
        heading: "Verifiable privacy you can inspect",
        paragraphs: [
          "You don't have to take any privacy policy on faith. Open your browser's Network tab in DevTools while compressing a PNG, generating a bcrypt hash, or estimating concrete volume on GSVA Lab—you will see zero outbound payloads carrying your files or inputs.",
        ],
      },
    ],
  },
];

export function getGuideBySlug(slug: string): Guide | undefined {
  return GUIDES.find((g) => g.slug === slug);
}
