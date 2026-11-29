// Auto-generated from live sitemaps:
// - https://tools.gsvalab.com/sitemap.xml (152 URLs)
// - https://home.gsvalab.com/sitemap.xml (12 URLs)
// Clean URLs with no trailing slashes on subpages.

export type SubdomainId = 'tools' | 'home';

export interface SubdomainEntry {
  id: SubdomainId;
  name: string;
  host: string;
  url: string;
  badge: string;
  tagline: string;
  description: string;
  toolCountLabel: string;
}

export interface ToolCategory {
  id: string;
  subdomainId: SubdomainId;
  name: string;
  shortName: string;
  description: string;
  url: string;
}

export interface EcosystemTool {
  id: string;
  name: string;
  slug: string;
  category: string;
  categoryName: string;
  subdomainId: SubdomainId;
  subdomainHost: string;
  url: string;
  description: string;
}

export const SUBDOMAINS: SubdomainEntry[] = [
  {
    id: 'tools',
    name: 'GSVA Tools',
    host: 'tools.gsvalab.com',
    url: 'https://tools.gsvalab.com',
    badge: '133+ UTILITIES',
    tagline: 'Privacy-first file, media, and developer utilities.',
    description:
      'Compress PDFs and PNGs, convert video to GIF, edit audio, format JSON/CSV/XML, and generate secure passwords directly in browser memory.',
    toolCountLabel: '133 Tools · 14 Categories',
  },
  {
    id: 'home',
    name: 'GSVA Home Tools',
    host: 'home.gsvalab.com',
    url: 'https://home.gsvalab.com',
    badge: '6 ESTIMATORS',
    tagline: 'Zero-server home, renovation & landscaping calculators.',
    description:
      'Accurate material estimators for paint, concrete, mulch, tile wastage, fencing, and gravel with instant local calculation and saved state.',
    toolCountLabel: '6 Calculators · Zero Tracking',
  },
];

export const TOOL_CATEGORIES: ToolCategory[] = [
  {
    "id": "audio",
    "subdomainId": "tools",
    "name": "Audio Tools",
    "shortName": "Audio",
    "description": "Trim, loop, merge, extract, and adjust audio playback speed.",
    "url": "https://tools.gsvalab.com/categories/audio"
  },
  {
    "id": "converters",
    "subdomainId": "tools",
    "name": "Format Converters",
    "shortName": "Converters",
    "description": "Convert video to GIF, images to JPG/WebP, and audio formats.",
    "url": "https://tools.gsvalab.com/categories/converters"
  },
  {
    "id": "csv",
    "subdomainId": "tools",
    "name": "CSV & Tabular",
    "shortName": "CSV",
    "description": "Transpose, clean, swap columns, and convert CSV to JSON, TSV, XML, or YAML.",
    "url": "https://tools.gsvalab.com/categories/csv"
  },
  {
    "id": "gif",
    "subdomainId": "tools",
    "name": "GIF Studio",
    "shortName": "GIF",
    "description": "Create animated GIFs from images and control GIF playback speed.",
    "url": "https://tools.gsvalab.com/categories/gif"
  },
  {
    "id": "image-generic",
    "subdomainId": "tools",
    "name": "Image Studio",
    "shortName": "Image",
    "description": "Resize, crop, remove backgrounds, watermark, and generate QR codes.",
    "url": "https://tools.gsvalab.com/categories/image-generic"
  },
  {
    "id": "json",
    "subdomainId": "tools",
    "name": "JSON Tools",
    "shortName": "JSON",
    "description": "Validate, prettify, minify, diff, and convert JSON to CSV or XML.",
    "url": "https://tools.gsvalab.com/categories/json"
  },
  {
    "id": "list",
    "subdomainId": "tools",
    "name": "List Utilities",
    "shortName": "List",
    "description": "Sort, deduplicate, shuffle, chunk, and analyze text lists.",
    "url": "https://tools.gsvalab.com/categories/list"
  },
  {
    "id": "number",
    "subdomainId": "tools",
    "name": "Number & Engineering",
    "shortName": "Number",
    "description": "Byte converters, random generators, Ohm's law, and voltage drop calculators.",
    "url": "https://tools.gsvalab.com/categories/number"
  },
  {
    "id": "pdf",
    "subdomainId": "tools",
    "name": "PDF Tools",
    "shortName": "PDF",
    "description": "Merge, split, compress, protect, rotate, and convert PDF documents locally.",
    "url": "https://tools.gsvalab.com/categories/pdf"
  },
  {
    "id": "png",
    "subdomainId": "tools",
    "name": "PNG Tools",
    "shortName": "PNG",
    "description": "Losslessly compress PNGs and convert images to PNG in your browser.",
    "url": "https://tools.gsvalab.com/categories/png"
  },
  {
    "id": "string",
    "subdomainId": "tools",
    "name": "Text & String",
    "shortName": "Text",
    "description": "Generate passwords, hash with bcrypt, encode Base64, and compare text.",
    "url": "https://tools.gsvalab.com/categories/string"
  },
  {
    "id": "time",
    "subdomainId": "tools",
    "name": "Time & Date",
    "shortName": "Time",
    "description": "Unix timestamps, crontab expressions, time-to-decimal, and date math.",
    "url": "https://tools.gsvalab.com/categories/time"
  },
  {
    "id": "video",
    "subdomainId": "tools",
    "name": "Video Tools",
    "shortName": "Video",
    "description": "Trim, crop, compress, merge, rotate, and speed-adjust video clips.",
    "url": "https://tools.gsvalab.com/categories/video"
  },
  {
    "id": "xml",
    "subdomainId": "tools",
    "name": "XML Tools",
    "shortName": "XML",
    "description": "Beautify and validate XML documents with zero server uploads.",
    "url": "https://tools.gsvalab.com/categories/xml"
  },
  {
    "id": "home-calculators",
    "subdomainId": "home",
    "name": "Home & Yard Estimators",
    "shortName": "Home",
    "description": "Calculate paint, concrete, mulch, tile wastage, fencing, and gravel quantities.",
    "url": "https://home.gsvalab.com"
  }
];

export const ECOSYSTEM_TOOLS: EcosystemTool[] = [
  {
    "id": "tools-audio-change-speed",
    "name": "Change Speed",
    "slug": "change-speed",
    "category": "audio",
    "categoryName": "Audio",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/audio/change-speed",
    "description": "Run Change Speed directly in your browser with zero file uploads."
  },
  {
    "id": "tools-audio-extract-audio",
    "name": "Extract Audio",
    "slug": "extract-audio",
    "category": "audio",
    "categoryName": "Audio",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/audio/extract-audio",
    "description": "Run Extract Audio directly in your browser with zero file uploads."
  },
  {
    "id": "tools-audio-loop",
    "name": "Loop",
    "slug": "loop",
    "category": "audio",
    "categoryName": "Audio",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/audio/loop",
    "description": "Run Loop directly in your browser with zero file uploads."
  },
  {
    "id": "tools-audio-merge-audio",
    "name": "Merge Audio",
    "slug": "merge-audio",
    "category": "audio",
    "categoryName": "Audio",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/audio/merge-audio",
    "description": "Run Merge Audio directly in your browser with zero file uploads."
  },
  {
    "id": "tools-audio-trim",
    "name": "Trim",
    "slug": "trim",
    "category": "audio",
    "categoryName": "Audio",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/audio/trim",
    "description": "Run Trim directly in your browser with zero file uploads."
  },
  {
    "id": "tools-converters-audio-converter",
    "name": "Audio Converter",
    "slug": "audio-converter",
    "category": "converters",
    "categoryName": "Converters",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/converters/audio-converter",
    "description": "Run Audio Converter directly in your browser with zero file uploads."
  },
  {
    "id": "tools-converters-convert-to-jpg",
    "name": "Convert To JPG",
    "slug": "convert-to-jpg",
    "category": "converters",
    "categoryName": "Converters",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/converters/convert-to-jpg",
    "description": "Run Convert To JPG directly in your browser with zero file uploads."
  },
  {
    "id": "tools-converters-convert-to-webp",
    "name": "Convert To WEBP",
    "slug": "convert-to-webp",
    "category": "converters",
    "categoryName": "Converters",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/converters/convert-to-webp",
    "description": "Run Convert To WEBP directly in your browser with zero file uploads."
  },
  {
    "id": "tools-converters-video-to-gif",
    "name": "Video To GIF",
    "slug": "video-to-gif",
    "category": "converters",
    "categoryName": "Converters",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/converters/video-to-gif",
    "description": "Run Video To GIF directly in your browser with zero file uploads."
  },
  {
    "id": "tools-csv-change-csv-separator",
    "name": "Change CSV Separator",
    "slug": "change-csv-separator",
    "category": "csv",
    "categoryName": "CSV",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/csv/change-csv-separator",
    "description": "Run Change CSV Separator directly in your browser with zero file uploads."
  },
  {
    "id": "tools-csv-csv-rows-to-columns",
    "name": "CSV Rows To Columns",
    "slug": "csv-rows-to-columns",
    "category": "csv",
    "categoryName": "CSV",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/csv/csv-rows-to-columns",
    "description": "Run CSV Rows To Columns directly in your browser with zero file uploads."
  },
  {
    "id": "tools-csv-csv-to-json",
    "name": "CSV to JSON Converter",
    "slug": "csv-to-json",
    "category": "csv",
    "categoryName": "CSV",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/csv/csv-to-json",
    "description": "Run CSV to JSON Converter directly in your browser with zero file uploads."
  },
  {
    "id": "tools-csv-csv-to-tsv",
    "name": "CSV to TSV Converter",
    "slug": "csv-to-tsv",
    "category": "csv",
    "categoryName": "CSV",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/csv/csv-to-tsv",
    "description": "Run CSV to TSV Converter directly in your browser with zero file uploads."
  },
  {
    "id": "tools-csv-csv-to-xml",
    "name": "CSV to XML Converter",
    "slug": "csv-to-xml",
    "category": "csv",
    "categoryName": "CSV",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/csv/csv-to-xml",
    "description": "Run CSV to XML Converter directly in your browser with zero file uploads."
  },
  {
    "id": "tools-csv-csv-to-yaml",
    "name": "CSV to YAML Converter",
    "slug": "csv-to-yaml",
    "category": "csv",
    "categoryName": "CSV",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/csv/csv-to-yaml",
    "description": "Run CSV to YAML Converter directly in your browser with zero file uploads."
  },
  {
    "id": "tools-csv-find-incomplete-csv-records",
    "name": "Find Incomplete CSV Records",
    "slug": "find-incomplete-csv-records",
    "category": "csv",
    "categoryName": "CSV",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/csv/find-incomplete-csv-records",
    "description": "Run Find Incomplete CSV Records directly in your browser with zero file uploads."
  },
  {
    "id": "tools-csv-insert-csv-columns",
    "name": "Insert CSV Columns",
    "slug": "insert-csv-columns",
    "category": "csv",
    "categoryName": "CSV",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/csv/insert-csv-columns",
    "description": "Run Insert CSV Columns directly in your browser with zero file uploads."
  },
  {
    "id": "tools-csv-swap-csv-columns",
    "name": "Swap CSV Columns",
    "slug": "swap-csv-columns",
    "category": "csv",
    "categoryName": "CSV",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/csv/swap-csv-columns",
    "description": "Run Swap CSV Columns directly in your browser with zero file uploads."
  },
  {
    "id": "tools-csv-transpose-csv",
    "name": "Transpose CSV",
    "slug": "transpose-csv",
    "category": "csv",
    "categoryName": "CSV",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/csv/transpose-csv",
    "description": "Run Transpose CSV directly in your browser with zero file uploads."
  },
  {
    "id": "tools-csv-tsv-to-json",
    "name": "TSV to JSON Converter",
    "slug": "tsv-to-json",
    "category": "csv",
    "categoryName": "CSV",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/csv/tsv-to-json",
    "description": "Run TSV to JSON Converter directly in your browser with zero file uploads."
  },
  {
    "id": "tools-gif-change-speed",
    "name": "Change Speed",
    "slug": "change-speed",
    "category": "gif",
    "categoryName": "GIF",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/gif/change-speed",
    "description": "Run Change Speed directly in your browser with zero file uploads."
  },
  {
    "id": "tools-gif-images-to-gif",
    "name": "Images To GIF",
    "slug": "images-to-gif",
    "category": "gif",
    "categoryName": "GIF",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/gif/images-to-gif",
    "description": "Run Images To GIF directly in your browser with zero file uploads."
  },
  {
    "id": "tools-image-generic-change-colors",
    "name": "Change Colors",
    "slug": "change-colors",
    "category": "image-generic",
    "categoryName": "Image",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/image-generic/change-colors",
    "description": "Run Change Colors directly in your browser with zero file uploads."
  },
  {
    "id": "tools-image-generic-change-opacity",
    "name": "Change Opacity",
    "slug": "change-opacity",
    "category": "image-generic",
    "categoryName": "Image",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/image-generic/change-opacity",
    "description": "Run Change Opacity directly in your browser with zero file uploads."
  },
  {
    "id": "tools-image-generic-compress",
    "name": "Compress",
    "slug": "compress",
    "category": "image-generic",
    "categoryName": "Image",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/image-generic/compress",
    "description": "Run Compress directly in your browser with zero file uploads."
  },
  {
    "id": "tools-image-generic-create-transparent",
    "name": "Create Transparent",
    "slug": "create-transparent",
    "category": "image-generic",
    "categoryName": "Image",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/image-generic/create-transparent",
    "description": "Run Create Transparent directly in your browser with zero file uploads."
  },
  {
    "id": "tools-image-generic-crop",
    "name": "Crop",
    "slug": "crop",
    "category": "image-generic",
    "categoryName": "Image",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/image-generic/crop",
    "description": "Run Crop directly in your browser with zero file uploads."
  },
  {
    "id": "tools-image-generic-editor",
    "name": "Editor",
    "slug": "editor",
    "category": "image-generic",
    "categoryName": "Image",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/image-generic/editor",
    "description": "Run Editor directly in your browser with zero file uploads."
  },
  {
    "id": "tools-image-generic-image-to-text",
    "name": "Image To Text",
    "slug": "image-to-text",
    "category": "image-generic",
    "categoryName": "Image",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/image-generic/image-to-text",
    "description": "Run Image To Text directly in your browser with zero file uploads."
  },
  {
    "id": "tools-image-generic-qr-code",
    "name": "QR Code Generator",
    "slug": "qr-code",
    "category": "image-generic",
    "categoryName": "Image",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/image-generic/qr-code",
    "description": "Run QR Code Generator directly in your browser with zero file uploads."
  },
  {
    "id": "tools-image-generic-remove-background",
    "name": "Remove Background",
    "slug": "remove-background",
    "category": "image-generic",
    "categoryName": "Image",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/image-generic/remove-background",
    "description": "Run Remove Background directly in your browser with zero file uploads."
  },
  {
    "id": "tools-image-generic-resize",
    "name": "Resize",
    "slug": "resize",
    "category": "image-generic",
    "categoryName": "Image",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/image-generic/resize",
    "description": "Run Resize directly in your browser with zero file uploads."
  },
  {
    "id": "tools-image-generic-rotate",
    "name": "Rotate",
    "slug": "rotate",
    "category": "image-generic",
    "categoryName": "Image",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/image-generic/rotate",
    "description": "Run Rotate directly in your browser with zero file uploads."
  },
  {
    "id": "tools-image-generic-split-to-pages",
    "name": "Split To Pages",
    "slug": "split-to-pages",
    "category": "image-generic",
    "categoryName": "Image",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/image-generic/split-to-pages",
    "description": "Run Split To Pages directly in your browser with zero file uploads."
  },
  {
    "id": "tools-image-generic-watermark",
    "name": "Watermark",
    "slug": "watermark",
    "category": "image-generic",
    "categoryName": "Image",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/image-generic/watermark",
    "description": "Run Watermark directly in your browser with zero file uploads."
  },
  {
    "id": "tools-json-escape-json",
    "name": "Escape JSON",
    "slug": "escape-json",
    "category": "json",
    "categoryName": "JSON",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/json/escape-json",
    "description": "Run Escape JSON directly in your browser with zero file uploads."
  },
  {
    "id": "tools-json-json-comparison",
    "name": "JSON Comparison",
    "slug": "json-comparison",
    "category": "json",
    "categoryName": "JSON",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/json/json-comparison",
    "description": "Run JSON Comparison directly in your browser with zero file uploads."
  },
  {
    "id": "tools-json-json-to-csv",
    "name": "JSON to CSV Converter",
    "slug": "json-to-csv",
    "category": "json",
    "categoryName": "JSON",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/json/json-to-csv",
    "description": "Run JSON to CSV Converter directly in your browser with zero file uploads."
  },
  {
    "id": "tools-json-json-to-xml",
    "name": "JSON to XML Converter",
    "slug": "json-to-xml",
    "category": "json",
    "categoryName": "JSON",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/json/json-to-xml",
    "description": "Run JSON to XML Converter directly in your browser with zero file uploads."
  },
  {
    "id": "tools-json-minify",
    "name": "Minify",
    "slug": "minify",
    "category": "json",
    "categoryName": "JSON",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/json/minify",
    "description": "Run Minify directly in your browser with zero file uploads."
  },
  {
    "id": "tools-json-prettify",
    "name": "Prettify",
    "slug": "prettify",
    "category": "json",
    "categoryName": "JSON",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/json/prettify",
    "description": "Run Prettify directly in your browser with zero file uploads."
  },
  {
    "id": "tools-json-sort",
    "name": "Sort",
    "slug": "sort",
    "category": "json",
    "categoryName": "JSON",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/json/sort",
    "description": "Run Sort directly in your browser with zero file uploads."
  },
  {
    "id": "tools-json-stringify",
    "name": "Stringify",
    "slug": "stringify",
    "category": "json",
    "categoryName": "JSON",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/json/stringify",
    "description": "Run Stringify directly in your browser with zero file uploads."
  },
  {
    "id": "tools-json-validateJson",
    "name": "JSON Validator",
    "slug": "validateJson",
    "category": "json",
    "categoryName": "JSON",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/json/validateJson",
    "description": "Run JSON Validator directly in your browser with zero file uploads."
  },
  {
    "id": "tools-list-chunk",
    "name": "Chunk",
    "slug": "chunk",
    "category": "list",
    "categoryName": "List",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/list/chunk",
    "description": "Run Chunk directly in your browser with zero file uploads."
  },
  {
    "id": "tools-list-duplicate",
    "name": "Duplicate",
    "slug": "duplicate",
    "category": "list",
    "categoryName": "List",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/list/duplicate",
    "description": "Run Duplicate directly in your browser with zero file uploads."
  },
  {
    "id": "tools-list-find-most-popular",
    "name": "Find Most Popular",
    "slug": "find-most-popular",
    "category": "list",
    "categoryName": "List",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/list/find-most-popular",
    "description": "Run Find Most Popular directly in your browser with zero file uploads."
  },
  {
    "id": "tools-list-find-unique",
    "name": "Find Unique",
    "slug": "find-unique",
    "category": "list",
    "categoryName": "List",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/list/find-unique",
    "description": "Run Find Unique directly in your browser with zero file uploads."
  },
  {
    "id": "tools-list-reverse",
    "name": "Reverse",
    "slug": "reverse",
    "category": "list",
    "categoryName": "List",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/list/reverse",
    "description": "Run Reverse directly in your browser with zero file uploads."
  },
  {
    "id": "tools-list-rotate",
    "name": "Rotate",
    "slug": "rotate",
    "category": "list",
    "categoryName": "List",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/list/rotate",
    "description": "Run Rotate directly in your browser with zero file uploads."
  },
  {
    "id": "tools-list-shuffle",
    "name": "Shuffle",
    "slug": "shuffle",
    "category": "list",
    "categoryName": "List",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/list/shuffle",
    "description": "Run Shuffle directly in your browser with zero file uploads."
  },
  {
    "id": "tools-list-sort",
    "name": "Sort",
    "slug": "sort",
    "category": "list",
    "categoryName": "List",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/list/sort",
    "description": "Run Sort directly in your browser with zero file uploads."
  },
  {
    "id": "tools-list-truncate",
    "name": "Truncate",
    "slug": "truncate",
    "category": "list",
    "categoryName": "List",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/list/truncate",
    "description": "Run Truncate directly in your browser with zero file uploads."
  },
  {
    "id": "tools-list-unwrap",
    "name": "Unwrap",
    "slug": "unwrap",
    "category": "list",
    "categoryName": "List",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/list/unwrap",
    "description": "Run Unwrap directly in your browser with zero file uploads."
  },
  {
    "id": "tools-list-wrap",
    "name": "Wrap",
    "slug": "wrap",
    "category": "list",
    "categoryName": "List",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/list/wrap",
    "description": "Run Wrap directly in your browser with zero file uploads."
  },
  {
    "id": "tools-number-arithmetic-sequence",
    "name": "Arithmetic Sequence",
    "slug": "arithmetic-sequence",
    "category": "number",
    "categoryName": "Number",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/number/arithmetic-sequence",
    "description": "Run Arithmetic Sequence directly in your browser with zero file uploads."
  },
  {
    "id": "tools-number-byte-converter",
    "name": "Byte Converter",
    "slug": "byte-converter",
    "category": "number",
    "categoryName": "Number",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/number/byte-converter",
    "description": "Run Byte Converter directly in your browser with zero file uploads."
  },
  {
    "id": "tools-number-generate",
    "name": "Generate",
    "slug": "generate",
    "category": "number",
    "categoryName": "Number",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/number/generate",
    "description": "Run Generate directly in your browser with zero file uploads."
  },
  {
    "id": "tools-number-generic-calc-area-sphere",
    "name": "Area Sphere",
    "slug": "area-sphere",
    "category": "number",
    "categoryName": "Number",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/number/generic-calc/area-sphere",
    "description": "Run Area Sphere directly in your browser with zero file uploads."
  },
  {
    "id": "tools-number-generic-calc-cable-voltage-drop",
    "name": "Cable Voltage Drop",
    "slug": "cable-voltage-drop",
    "category": "number",
    "categoryName": "Number",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/number/generic-calc/cable-voltage-drop",
    "description": "Run Cable Voltage Drop directly in your browser with zero file uploads."
  },
  {
    "id": "tools-number-generic-calc-ohms-law",
    "name": "Ohm's Law Calculator",
    "slug": "ohms-law",
    "category": "number",
    "categoryName": "Number",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/number/generic-calc/ohms-law",
    "description": "Run Ohm's Law Calculator directly in your browser with zero file uploads."
  },
  {
    "id": "tools-number-generic-calc-slackline-tension",
    "name": "Slackline Tension",
    "slug": "slackline-tension",
    "category": "number",
    "categoryName": "Number",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/number/generic-calc/slackline-tension",
    "description": "Run Slackline Tension directly in your browser with zero file uploads."
  },
  {
    "id": "tools-number-generic-calc-volume-sphere",
    "name": "Volume Sphere",
    "slug": "volume-sphere",
    "category": "number",
    "categoryName": "Number",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/number/generic-calc/volume-sphere",
    "description": "Run Volume Sphere directly in your browser with zero file uploads."
  },
  {
    "id": "tools-number-number-to-words",
    "name": "Number To Words",
    "slug": "number-to-words",
    "category": "number",
    "categoryName": "Number",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/number/number-to-words",
    "description": "Run Number To Words directly in your browser with zero file uploads."
  },
  {
    "id": "tools-number-random-number-generator",
    "name": "Random Number Generator",
    "slug": "random-number-generator",
    "category": "number",
    "categoryName": "Number",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/number/random-number-generator",
    "description": "Run Random Number Generator directly in your browser with zero file uploads."
  },
  {
    "id": "tools-number-random-port-generator",
    "name": "Random Port Generator",
    "slug": "random-port-generator",
    "category": "number",
    "categoryName": "Number",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/number/random-port-generator",
    "description": "Run Random Port Generator directly in your browser with zero file uploads."
  },
  {
    "id": "tools-number-sum",
    "name": "Sum",
    "slug": "sum",
    "category": "number",
    "categoryName": "Number",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/number/sum",
    "description": "Run Sum directly in your browser with zero file uploads."
  },
  {
    "id": "tools-pdf-compress-pdf",
    "name": "Compress PDF",
    "slug": "compress-pdf",
    "category": "pdf",
    "categoryName": "PDF",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/pdf/compress-pdf",
    "description": "Run Compress PDF directly in your browser with zero file uploads."
  },
  {
    "id": "tools-pdf-convert-to-pdf",
    "name": "Convert To PDF",
    "slug": "convert-to-pdf",
    "category": "pdf",
    "categoryName": "PDF",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/pdf/convert-to-pdf",
    "description": "Run Convert To PDF directly in your browser with zero file uploads."
  },
  {
    "id": "tools-pdf-editor",
    "name": "Editor",
    "slug": "editor",
    "category": "pdf",
    "categoryName": "PDF",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/pdf/editor",
    "description": "Run Editor directly in your browser with zero file uploads."
  },
  {
    "id": "tools-pdf-extract-image-from-pdf",
    "name": "Extract Image From PDF",
    "slug": "extract-image-from-pdf",
    "category": "pdf",
    "categoryName": "PDF",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/pdf/extract-image-from-pdf",
    "description": "Run Extract Image From PDF directly in your browser with zero file uploads."
  },
  {
    "id": "tools-pdf-form-pdf",
    "name": "Form PDF",
    "slug": "form-pdf",
    "category": "pdf",
    "categoryName": "PDF",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/pdf/form-pdf",
    "description": "Run Form PDF directly in your browser with zero file uploads."
  },
  {
    "id": "tools-pdf-merge-pdf",
    "name": "Merge PDF",
    "slug": "merge-pdf",
    "category": "pdf",
    "categoryName": "PDF",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/pdf/merge-pdf",
    "description": "Run Merge PDF directly in your browser with zero file uploads."
  },
  {
    "id": "tools-pdf-pdf-to-epub",
    "name": "PDF to EPUB Converter",
    "slug": "pdf-to-epub",
    "category": "pdf",
    "categoryName": "PDF",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/pdf/pdf-to-epub",
    "description": "Run PDF to EPUB Converter directly in your browser with zero file uploads."
  },
  {
    "id": "tools-pdf-pdf-to-png",
    "name": "PDF to PNG Converter",
    "slug": "pdf-to-png",
    "category": "pdf",
    "categoryName": "PDF",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/pdf/pdf-to-png",
    "description": "Run PDF to PNG Converter directly in your browser with zero file uploads."
  },
  {
    "id": "tools-pdf-protect-pdf",
    "name": "Protect PDF",
    "slug": "protect-pdf",
    "category": "pdf",
    "categoryName": "PDF",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/pdf/protect-pdf",
    "description": "Run Protect PDF directly in your browser with zero file uploads."
  },
  {
    "id": "tools-pdf-rotate-pdf",
    "name": "Rotate PDF",
    "slug": "rotate-pdf",
    "category": "pdf",
    "categoryName": "PDF",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/pdf/rotate-pdf",
    "description": "Run Rotate PDF directly in your browser with zero file uploads."
  },
  {
    "id": "tools-pdf-split-pdf",
    "name": "Split PDF",
    "slug": "split-pdf",
    "category": "pdf",
    "categoryName": "PDF",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/pdf/split-pdf",
    "description": "Run Split PDF directly in your browser with zero file uploads."
  },
  {
    "id": "tools-png-compress-png",
    "name": "Compress PNG",
    "slug": "compress-png",
    "category": "png",
    "categoryName": "PNG",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/png/compress-png",
    "description": "Run Compress PNG directly in your browser with zero file uploads."
  },
  {
    "id": "tools-png-convert-jgp-to-png",
    "name": "Convert JPG to PNG",
    "slug": "convert-jgp-to-png",
    "category": "png",
    "categoryName": "PNG",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/png/convert-jgp-to-png",
    "description": "Run Convert JPG to PNG directly in your browser with zero file uploads."
  },
  {
    "id": "tools-string-base64",
    "name": "Base64 Encoder & Decoder",
    "slug": "base64",
    "category": "string",
    "categoryName": "Text",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/string/base64",
    "description": "Run Base64 Encoder & Decoder directly in your browser with zero file uploads."
  },
  {
    "id": "tools-string-bcrypt",
    "name": "Bcrypt Hash Generator",
    "slug": "bcrypt",
    "category": "string",
    "categoryName": "Text",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/string/bcrypt",
    "description": "Run Bcrypt Hash Generator directly in your browser with zero file uploads."
  },
  {
    "id": "tools-string-censor",
    "name": "Censor",
    "slug": "censor",
    "category": "string",
    "categoryName": "Text",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/string/censor",
    "description": "Run Censor directly in your browser with zero file uploads."
  },
  {
    "id": "tools-string-create-palindrome",
    "name": "Create Palindrome",
    "slug": "create-palindrome",
    "category": "string",
    "categoryName": "Text",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/string/create-palindrome",
    "description": "Run Create Palindrome directly in your browser with zero file uploads."
  },
  {
    "id": "tools-string-email-extractor",
    "name": "Email Extractor",
    "slug": "email-extractor",
    "category": "string",
    "categoryName": "Text",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/string/email-extractor",
    "description": "Run Email Extractor directly in your browser with zero file uploads."
  },
  {
    "id": "tools-string-extract-substring",
    "name": "Extract Substring",
    "slug": "extract-substring",
    "category": "string",
    "categoryName": "Text",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/string/extract-substring",
    "description": "Run Extract Substring directly in your browser with zero file uploads."
  },
  {
    "id": "tools-string-hidden-character-detector",
    "name": "Hidden Character Detector",
    "slug": "hidden-character-detector",
    "category": "string",
    "categoryName": "Text",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/string/hidden-character-detector",
    "description": "Run Hidden Character Detector directly in your browser with zero file uploads."
  },
  {
    "id": "tools-string-join",
    "name": "Join",
    "slug": "join",
    "category": "string",
    "categoryName": "Text",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/string/join",
    "description": "Run Join directly in your browser with zero file uploads."
  },
  {
    "id": "tools-string-palindrome",
    "name": "Palindrome",
    "slug": "palindrome",
    "category": "string",
    "categoryName": "Text",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/string/palindrome",
    "description": "Run Palindrome directly in your browser with zero file uploads."
  },
  {
    "id": "tools-string-password-generator",
    "name": "Password Generator",
    "slug": "password-generator",
    "category": "string",
    "categoryName": "Text",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/string/password-generator",
    "description": "Run Password Generator directly in your browser with zero file uploads."
  },
  {
    "id": "tools-string-quote",
    "name": "Quote",
    "slug": "quote",
    "category": "string",
    "categoryName": "Text",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/string/quote",
    "description": "Run Quote directly in your browser with zero file uploads."
  },
  {
    "id": "tools-string-randomize-case",
    "name": "Randomize Case",
    "slug": "randomize-case",
    "category": "string",
    "categoryName": "Text",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/string/randomize-case",
    "description": "Run Randomize Case directly in your browser with zero file uploads."
  },
  {
    "id": "tools-string-remove-duplicate-lines",
    "name": "Remove Duplicate Lines",
    "slug": "remove-duplicate-lines",
    "category": "string",
    "categoryName": "Text",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/string/remove-duplicate-lines",
    "description": "Run Remove Duplicate Lines directly in your browser with zero file uploads."
  },
  {
    "id": "tools-string-repeat",
    "name": "Repeat",
    "slug": "repeat",
    "category": "string",
    "categoryName": "Text",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/string/repeat",
    "description": "Run Repeat directly in your browser with zero file uploads."
  },
  {
    "id": "tools-string-replacer",
    "name": "Replacer",
    "slug": "replacer",
    "category": "string",
    "categoryName": "Text",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/string/replacer",
    "description": "Run Replacer directly in your browser with zero file uploads."
  },
  {
    "id": "tools-string-reverse",
    "name": "Reverse",
    "slug": "reverse",
    "category": "string",
    "categoryName": "Text",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/string/reverse",
    "description": "Run Reverse directly in your browser with zero file uploads."
  },
  {
    "id": "tools-string-rot13",
    "name": "ROT13 Cipher",
    "slug": "rot13",
    "category": "string",
    "categoryName": "Text",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/string/rot13",
    "description": "Run ROT13 Cipher directly in your browser with zero file uploads."
  },
  {
    "id": "tools-string-rotate",
    "name": "Rotate",
    "slug": "rotate",
    "category": "string",
    "categoryName": "Text",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/string/rotate",
    "description": "Run Rotate directly in your browser with zero file uploads."
  },
  {
    "id": "tools-string-slug-generator",
    "name": "Slug Generator",
    "slug": "slug-generator",
    "category": "string",
    "categoryName": "Text",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/string/slug-generator",
    "description": "Run Slug Generator directly in your browser with zero file uploads."
  },
  {
    "id": "tools-string-split",
    "name": "Split",
    "slug": "split",
    "category": "string",
    "categoryName": "Text",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/string/split",
    "description": "Run Split directly in your browser with zero file uploads."
  },
  {
    "id": "tools-string-statistics",
    "name": "Statistics",
    "slug": "statistics",
    "category": "string",
    "categoryName": "Text",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/string/statistics",
    "description": "Run Statistics directly in your browser with zero file uploads."
  },
  {
    "id": "tools-string-table-text-converter",
    "name": "Table Text Converter",
    "slug": "table-text-converter",
    "category": "string",
    "categoryName": "Text",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/string/table-text-converter",
    "description": "Run Table Text Converter directly in your browser with zero file uploads."
  },
  {
    "id": "tools-string-text-compare",
    "name": "Text Compare",
    "slug": "text-compare",
    "category": "string",
    "categoryName": "Text",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/string/text-compare",
    "description": "Run Text Compare directly in your browser with zero file uploads."
  },
  {
    "id": "tools-string-to-morse",
    "name": "Text to Morse Code",
    "slug": "to-morse",
    "category": "string",
    "categoryName": "Text",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/string/to-morse",
    "description": "Run Text to Morse Code directly in your browser with zero file uploads."
  },
  {
    "id": "tools-string-truncate",
    "name": "Truncate",
    "slug": "truncate",
    "category": "string",
    "categoryName": "Text",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/string/truncate",
    "description": "Run Truncate directly in your browser with zero file uploads."
  },
  {
    "id": "tools-string-unicode",
    "name": "Unicode",
    "slug": "unicode",
    "category": "string",
    "categoryName": "Text",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/string/unicode",
    "description": "Run Unicode directly in your browser with zero file uploads."
  },
  {
    "id": "tools-string-uppercase",
    "name": "Uppercase",
    "slug": "uppercase",
    "category": "string",
    "categoryName": "Text",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/string/uppercase",
    "description": "Run Uppercase directly in your browser with zero file uploads."
  },
  {
    "id": "tools-string-url-decode-string",
    "name": "URL Decoder",
    "slug": "url-decode-string",
    "category": "string",
    "categoryName": "Text",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/string/url-decode-string",
    "description": "Run URL Decoder directly in your browser with zero file uploads."
  },
  {
    "id": "tools-string-url-editor",
    "name": "URL Editor",
    "slug": "url-editor",
    "category": "string",
    "categoryName": "Text",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/string/url-editor",
    "description": "Run URL Editor directly in your browser with zero file uploads."
  },
  {
    "id": "tools-string-url-encode-string",
    "name": "URL Encoder",
    "slug": "url-encode-string",
    "category": "string",
    "categoryName": "Text",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/string/url-encode-string",
    "description": "Run URL Encoder directly in your browser with zero file uploads."
  },
  {
    "id": "tools-time-check-leap-years",
    "name": "Check Leap Years",
    "slug": "check-leap-years",
    "category": "time",
    "categoryName": "Time",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/time/check-leap-years",
    "description": "Run Check Leap Years directly in your browser with zero file uploads."
  },
  {
    "id": "tools-time-convert-days-to-hours",
    "name": "Convert Days To Hours",
    "slug": "convert-days-to-hours",
    "category": "time",
    "categoryName": "Time",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/time/convert-days-to-hours",
    "description": "Run Convert Days To Hours directly in your browser with zero file uploads."
  },
  {
    "id": "tools-time-convert-hours-to-days",
    "name": "Convert Hours To Days",
    "slug": "convert-hours-to-days",
    "category": "time",
    "categoryName": "Time",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/time/convert-hours-to-days",
    "description": "Run Convert Hours To Days directly in your browser with zero file uploads."
  },
  {
    "id": "tools-time-convert-seconds-to-time",
    "name": "Convert Seconds To Time",
    "slug": "convert-seconds-to-time",
    "category": "time",
    "categoryName": "Time",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/time/convert-seconds-to-time",
    "description": "Run Convert Seconds To Time directly in your browser with zero file uploads."
  },
  {
    "id": "tools-time-convert-time-to-decimal",
    "name": "Convert Time To Decimal",
    "slug": "convert-time-to-decimal",
    "category": "time",
    "categoryName": "Time",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/time/convert-time-to-decimal",
    "description": "Run Convert Time To Decimal directly in your browser with zero file uploads."
  },
  {
    "id": "tools-time-convert-time-to-seconds",
    "name": "Convert Time To Seconds",
    "slug": "convert-time-to-seconds",
    "category": "time",
    "categoryName": "Time",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/time/convert-time-to-seconds",
    "description": "Run Convert Time To Seconds directly in your browser with zero file uploads."
  },
  {
    "id": "tools-time-convert-unix-to-date",
    "name": "Convert UNIX To Date",
    "slug": "convert-unix-to-date",
    "category": "time",
    "categoryName": "Time",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/time/convert-unix-to-date",
    "description": "Run Convert UNIX To Date directly in your browser with zero file uploads."
  },
  {
    "id": "tools-time-crontab-guru",
    "name": "Crontab Expression Editor",
    "slug": "crontab-guru",
    "category": "time",
    "categoryName": "Time",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/time/crontab-guru",
    "description": "Run Crontab Expression Editor directly in your browser with zero file uploads."
  },
  {
    "id": "tools-time-date-weekday-calculator",
    "name": "Date Weekday Calculator",
    "slug": "date-weekday-calculator",
    "category": "time",
    "categoryName": "Time",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/time/date-weekday-calculator",
    "description": "Run Date Weekday Calculator directly in your browser with zero file uploads."
  },
  {
    "id": "tools-time-time-between-dates",
    "name": "Time Between Dates",
    "slug": "time-between-dates",
    "category": "time",
    "categoryName": "Time",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/time/time-between-dates",
    "description": "Run Time Between Dates directly in your browser with zero file uploads."
  },
  {
    "id": "tools-time-truncate-clock-time",
    "name": "Truncate Clock Time",
    "slug": "truncate-clock-time",
    "category": "time",
    "categoryName": "Time",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/time/truncate-clock-time",
    "description": "Run Truncate Clock Time directly in your browser with zero file uploads."
  },
  {
    "id": "tools-video-add-audio",
    "name": "Add Audio",
    "slug": "add-audio",
    "category": "video",
    "categoryName": "Video",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/video/add-audio",
    "description": "Run Add Audio directly in your browser with zero file uploads."
  },
  {
    "id": "tools-video-change-speed",
    "name": "Change Speed",
    "slug": "change-speed",
    "category": "video",
    "categoryName": "Video",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/video/change-speed",
    "description": "Run Change Speed directly in your browser with zero file uploads."
  },
  {
    "id": "tools-video-compress",
    "name": "Compress",
    "slug": "compress",
    "category": "video",
    "categoryName": "Video",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/video/compress",
    "description": "Run Compress directly in your browser with zero file uploads."
  },
  {
    "id": "tools-video-crop-video",
    "name": "Crop Video",
    "slug": "crop-video",
    "category": "video",
    "categoryName": "Video",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/video/crop-video",
    "description": "Run Crop Video directly in your browser with zero file uploads."
  },
  {
    "id": "tools-video-flip",
    "name": "Flip",
    "slug": "flip",
    "category": "video",
    "categoryName": "Video",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/video/flip",
    "description": "Run Flip directly in your browser with zero file uploads."
  },
  {
    "id": "tools-video-loop",
    "name": "Loop",
    "slug": "loop",
    "category": "video",
    "categoryName": "Video",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/video/loop",
    "description": "Run Loop directly in your browser with zero file uploads."
  },
  {
    "id": "tools-video-merge-video",
    "name": "Merge Video",
    "slug": "merge-video",
    "category": "video",
    "categoryName": "Video",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/video/merge-video",
    "description": "Run Merge Video directly in your browser with zero file uploads."
  },
  {
    "id": "tools-video-resize",
    "name": "Resize",
    "slug": "resize",
    "category": "video",
    "categoryName": "Video",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/video/resize",
    "description": "Run Resize directly in your browser with zero file uploads."
  },
  {
    "id": "tools-video-rotate",
    "name": "Rotate",
    "slug": "rotate",
    "category": "video",
    "categoryName": "Video",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/video/rotate",
    "description": "Run Rotate directly in your browser with zero file uploads."
  },
  {
    "id": "tools-video-trim",
    "name": "Trim",
    "slug": "trim",
    "category": "video",
    "categoryName": "Video",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/video/trim",
    "description": "Run Trim directly in your browser with zero file uploads."
  },
  {
    "id": "tools-xml-xml-beautifier",
    "name": "XML Beautifier",
    "slug": "xml-beautifier",
    "category": "xml",
    "categoryName": "XML",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/xml/xml-beautifier",
    "description": "Run XML Beautifier directly in your browser with zero file uploads."
  },
  {
    "id": "tools-xml-xml-validator",
    "name": "XML Validator",
    "slug": "xml-validator",
    "category": "xml",
    "categoryName": "XML",
    "subdomainId": "tools",
    "subdomainHost": "tools.gsvalab.com",
    "url": "https://tools.gsvalab.com/xml/xml-validator",
    "description": "Run XML Validator directly in your browser with zero file uploads."
  },
  {
    "id": "home-paint-calculator",
    "name": "Paint Calculator",
    "slug": "paint-calculator",
    "category": "home-calculators",
    "categoryName": "Home",
    "subdomainId": "home",
    "subdomainHost": "home.gsvalab.com",
    "url": "https://home.gsvalab.com/paint-calculator",
    "description": "Estimate project materials with the Paint Calculator—100% client-side with local state."
  },
  {
    "id": "home-concrete-calculator",
    "name": "Concrete Calculator",
    "slug": "concrete-calculator",
    "category": "home-calculators",
    "categoryName": "Home",
    "subdomainId": "home",
    "subdomainHost": "home.gsvalab.com",
    "url": "https://home.gsvalab.com/concrete-calculator",
    "description": "Estimate project materials with the Concrete Calculator—100% client-side with local state."
  },
  {
    "id": "home-mulch-calculator",
    "name": "Mulch Calculator",
    "slug": "mulch-calculator",
    "category": "home-calculators",
    "categoryName": "Home",
    "subdomainId": "home",
    "subdomainHost": "home.gsvalab.com",
    "url": "https://home.gsvalab.com/mulch-calculator",
    "description": "Estimate project materials with the Mulch Calculator—100% client-side with local state."
  },
  {
    "id": "home-tile-wastage-calculator",
    "name": "Tile Wastage Calculator",
    "slug": "tile-wastage-calculator",
    "category": "home-calculators",
    "categoryName": "Home",
    "subdomainId": "home",
    "subdomainHost": "home.gsvalab.com",
    "url": "https://home.gsvalab.com/tile-wastage-calculator",
    "description": "Estimate project materials with the Tile Wastage Calculator—100% client-side with local state."
  },
  {
    "id": "home-fencing-calculator",
    "name": "Fencing Calculator",
    "slug": "fencing-calculator",
    "category": "home-calculators",
    "categoryName": "Home",
    "subdomainId": "home",
    "subdomainHost": "home.gsvalab.com",
    "url": "https://home.gsvalab.com/fencing-calculator",
    "description": "Estimate project materials with the Fencing Calculator—100% client-side with local state."
  },
  {
    "id": "home-gravel-calculator",
    "name": "Gravel Calculator",
    "slug": "gravel-calculator",
    "category": "home-calculators",
    "categoryName": "Home",
    "subdomainId": "home",
    "subdomainHost": "home.gsvalab.com",
    "url": "https://home.gsvalab.com/gravel-calculator",
    "description": "Estimate project materials with the Gravel Calculator—100% client-side with local state."
  }
];

export const FEATURED_TOOL_URLS = [
  'https://tools.gsvalab.com/pdf/compress-pdf',
  'https://tools.gsvalab.com/pdf/protect-pdf',
  'https://tools.gsvalab.com/png/compress-png',
  'https://tools.gsvalab.com/converters/video-to-gif',
  'https://tools.gsvalab.com/string/password-generator',
  'https://tools.gsvalab.com/json/prettify',
  'https://tools.gsvalab.com/csv/csv-to-json',
  'https://tools.gsvalab.com/time/convert-time-to-decimal',
  'https://home.gsvalab.com/paint-calculator',
  'https://home.gsvalab.com/concrete-calculator',
  'https://home.gsvalab.com/tile-wastage-calculator',
  'https://home.gsvalab.com/gravel-calculator',
] as const;

export function getToolsBySubdomain(subdomainId: SubdomainId): EcosystemTool[] {
  return ECOSYSTEM_TOOLS.filter((tool) => tool.subdomainId === subdomainId);
}

export function getFeaturedTools(): EcosystemTool[] {
  const byUrl = new Map(ECOSYSTEM_TOOLS.map((t) => [t.url, t]));
  return FEATURED_TOOL_URLS.map((u) => byUrl.get(u)).filter(
    (t): t is EcosystemTool => Boolean(t),
  );
}
