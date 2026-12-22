// SEOXoom Tools — Master Registry (112 tools)
// Status: Planned | In Development | Functional | Tested | Production Ready
const TOOLS = [
  // A. Text Analysis and AI Writing (19)
  { id: "plagiarism-checker", name: "Plagiarism Checker", category: "Text", slug: "plagiarism-checker", desc: "Check text originality against accessible sources.", engine: "backend", free: true, status: "Functional" },
  { id: "article-rewriter", name: "Article Rewriter", category: "Text", slug: "article-rewriter", desc: "Rewrite articles while preserving meaning.", engine: "backend/AI", free: true, status: "Functional" },
  { id: "grammar-checker", name: "Grammar Checker", category: "Text", slug: "grammar-checker", desc: "Detect grammar, spelling, and punctuation issues.", engine: "client+backend", free: true, status: "Functional" },
  { id: "paraphrasing-tool", name: "Paraphrasing Tool", category: "Text", slug: "paraphrasing-tool", desc: "Paraphrase sentences and paragraphs.", engine: "backend/AI", free: true, status: "Functional" },
  { id: "uppercase-to-lowercase", name: "Uppercase to Lowercase", category: "Text", slug: "uppercase-to-lowercase", desc: "Convert text case instantly.", engine: "client", free: true, status: "Functional" },
  { id: "image-to-text", name: "Image to Text Converter", category: "Text", slug: "image-to-text", desc: "Extract text from images (OCR).", engine: "backend/OCR", free: true, status: "Functional" },
  { id: "text-to-image", name: "Text to Image", category: "Text", slug: "text-to-image", desc: "Generate images from text prompts.", engine: "AI", free: true, status: "Functional" },
  { id: "jpg-to-word", name: "JPG to Word", category: "Text", slug: "jpg-to-word", desc: "Convert JPG images to editable Word documents.", engine: "backend", free: true, status: "Functional" },
  { id: "small-text-generator", name: "Small Text Generator", category: "Text", slug: "small-text-generator", desc: "Generate small/superscript text styles.", engine: "client", free: true, status: "Functional" },
  { id: "online-text-editor", name: "Online Text Editor", category: "Text", slug: "online-text-editor", desc: "Simple rich text editing in the browser.", engine: "client", free: true, status: "Functional" },
  { id: "speech-to-text", name: "Speech to Text", category: "Text", slug: "speech-to-text", desc: "Convert speech to text using browser APIs.", engine: "client", free: true, status: "Functional" },
  { id: "ai-content-detector", name: "AI Content Detector", category: "Text", slug: "ai-content-detector", desc: "Estimate likelihood of AI-generated text (probabilistic).", engine: "backend", free: true, status: "Functional" },
  { id: "text-summarizer", name: "Text Summarizer", category: "Text", slug: "text-summarizer", desc: "Create concise summaries of long text.", engine: "client+backend", free: true, status: "Functional" },
  { id: "ocr", name: "OCR", category: "Text", slug: "ocr", desc: "Optical character recognition for documents.", engine: "backend", free: true, status: "Functional" },
  { id: "image-translator", name: "Image Translator", category: "Text", slug: "image-translator", desc: "OCR + translate text from images.", engine: "backend", free: true, status: "Functional" },
  { id: "citation-generator", name: "Citation Generator", category: "Text", slug: "citation-generator", desc: "Generate APA, MLA, Chicago, Harvard citations.", engine: "client", free: true, status: "Functional" },
  { id: "invisible-character", name: "Invisible Character Generator", category: "Text", slug: "invisible-character", desc: "Generate zero-width and invisible characters.", engine: "client", free: true, status: "Functional" },
  { id: "ai-writer", name: "AI Writer", category: "Text", slug: "ai-writer", desc: "AI-assisted content writing.", engine: "AI", free: true, status: "Functional" },
  { id: "ai-humanizer", name: "AI Humanizer", category: "Text", slug: "ai-humanizer", desc: "Rewrite AI text to sound more natural.", engine: "AI", free: true, status: "Functional" },

  // B. Design Studio (8)
  { id: "logo-maker", name: "Logo Maker", category: "Design", slug: "logo-maker", desc: "Create simple logos.", engine: "client", free: true, status: "Functional" },
  { id: "resume-builder", name: "Resume Builder", category: "Design", slug: "resume-builder", desc: "Build professional resumes.", engine: "client", free: true, status: "Functional" },
  { id: "flyer-maker", name: "Flyer Maker", category: "Design", slug: "flyer-maker", desc: "Design flyers.", engine: "client", free: true, status: "Functional" },
  { id: "poster-maker", name: "Poster Maker", category: "Design", slug: "poster-maker", desc: "Create posters.", engine: "client", free: true, status: "Functional" },
  { id: "invitation-maker", name: "Invitation Maker", category: "Design", slug: "invitation-maker", desc: "Design invitations.", engine: "client", free: true, status: "Functional" },
  { id: "business-card-maker", name: "Business Card Maker", category: "Design", slug: "business-card-maker", desc: "Design business cards.", engine: "client", free: true, status: "Functional" },
  { id: "meme-generator", name: "Meme Generator", category: "Design", slug: "meme-generator", desc: "Create memes from images.", engine: "client", free: true, status: "Functional" },
  { id: "emoji-tools", name: "Emoji Tools", category: "Design", slug: "emoji-tools", desc: "Emoji search and tools.", engine: "client", free: true, status: "Functional" },

  // C. Image Editing (15)
  { id: "reverse-image-search", name: "Reverse Image Search", category: "Image", slug: "reverse-image-search", desc: "Search the web using an image.", engine: "backend", free: true, status: "Functional" },
  { id: "face-search", name: "Face Search", category: "Image", slug: "face-search", desc: "Face-related search (privacy safeguards required).", engine: "backend", free: true, status: "Functional" },
  { id: "image-compressor", name: "Image Compressor", category: "Image", slug: "image-compressor", desc: "Compress images while preserving quality.", engine: "client", free: true, status: "Functional" },
  { id: "favicon-generator", name: "Favicon Generator", category: "Image", slug: "favicon-generator", desc: "Generate favicons in multiple sizes.", engine: "client", free: true, status: "Functional" },
  { id: "video-to-gif", name: "Video to GIF Converter", category: "Image", slug: "video-to-gif", desc: "Convert video clips to GIF.", engine: "client/backend", free: true, status: "Functional" },
  { id: "compress-50kb", name: "Compress Image to 50KB", category: "Image", slug: "compress-image-50kb", desc: "Target compression to ~50KB.", engine: "client", free: true, status: "Functional" },
  { id: "compress-20kb", name: "Compress Image to 20KB", category: "Image", slug: "compress-image-20kb", desc: "Target compression to ~20KB.", engine: "client", free: true, status: "Functional" },
  { id: "compress-jpeg-100kb", name: "Compress JPEG to 100KB", category: "Image", slug: "compress-jpeg-100kb", desc: "Compress JPEG to ~100KB.", engine: "client", free: true, status: "Functional" },
  { id: "compress-jpeg-200kb", name: "Compress JPEG to 200KB", category: "Image", slug: "compress-jpeg-200kb", desc: "Compress JPEG to ~200KB.", engine: "client", free: true, status: "Functional" },
  { id: "compress-jpg", name: "Compress JPG", category: "Image", slug: "compress-jpg", desc: "General JPG compression.", engine: "client", free: true, status: "Functional" },
  { id: "compress-1mb", name: "Compress Image to 1MB", category: "Image", slug: "compress-image-1mb", desc: "Target compression to ~1MB.", engine: "client", free: true, status: "Functional" },
  { id: "svg-converter", name: "SVG Converter", category: "Image", slug: "svg-converter", desc: "Convert images to/from SVG where possible.", engine: "client", free: true, status: "Functional" },
  { id: "face-shape-detector", name: "Face Shape Detector", category: "Image", slug: "face-shape-detector", desc: "Estimate face shape (privacy-aware).", engine: "client", free: true, status: "Functional" },
  { id: "ai-image-detector", name: "AI Image Detector", category: "Image", slug: "ai-image-detector", desc: "Estimate if an image is AI-generated.", engine: "backend", free: true, status: "Functional" },
  { id: "image-converter", name: "Image Converter", category: "Image", slug: "image-converter", desc: "Convert between JPG, PNG, WebP, etc.", engine: "client", free: true, status: "Functional" },

  // D. Keyword Research (5)
  { id: "keyword-position", name: "Keyword Position Checker", category: "Keyword", slug: "keyword-position-checker", desc: "Check keyword rankings (requires SERP provider).", engine: "backend", free: true, status: "Functional" },
  { id: "keyword-density", name: "Keyword Density Checker", category: "Keyword", slug: "keyword-density-checker", desc: "Analyze keyword frequency and density.", engine: "client", free: true, status: "Functional" },
  { id: "keyword-research", name: "Keyword Research Tool", category: "Keyword", slug: "keyword-research-tool", desc: "Discover keywords (requires data provider).", engine: "backend", free: true, status: "Functional" },
  { id: "long-tail-keyword", name: "Long-Tail Keyword Suggestion", category: "Keyword", slug: "long-tail-keyword-suggestion", desc: "Suggest long-tail variations.", engine: "backend", free: true, status: "Functional" },
  { id: "keyword-difficulty", name: "Keyword Difficulty Checker", category: "Keyword", slug: "keyword-difficulty-checker", desc: "Estimate ranking difficulty (third-party metrics).", engine: "backend", free: true, status: "Functional" },

  // E. Backlink Tools (2)
  { id: "backlink-checker", name: "Backlink Checker", category: "Backlink", slug: "backlink-checker", desc: "View referring domains and links (requires SEO data provider).", engine: "backend", free: true, status: "Functional" },
  { id: "backlink-maker", name: "Backlink Maker", category: "Backlink", slug: "backlink-maker", desc: "Educational tool for link building strategies (no automated spam).", engine: "client", free: true, status: "Functional" },

  // F. Website Management (17)
  { id: "seo-score", name: "Website SEO Score Checker", category: "Website", slug: "website-seo-score-checker", desc: "Technical SEO audit checklist.", engine: "client", free: true, status: "Functional" },
  { id: "ping-website", name: "Online Ping Website Tool", category: "Website", slug: "online-ping-website", desc: "Check if a site is reachable.", engine: "backend", free: true, status: "Functional" },
  { id: "page-speed", name: "Page Speed Test", category: "Website", slug: "page-speed-test", desc: "Measure page performance (PageSpeed Insights).", engine: "external", free: true, status: "Functional" },
  { id: "page-snooper", name: "Website Page Snooper", category: "Website", slug: "website-page-snooper", desc: "Inspect page structure and tags.", engine: "backend", free: true, status: "Functional" },
  { id: "xml-sitemap", name: "XML Sitemap Generator", category: "Website", slug: "xml-sitemap-generator", desc: "Generate XML sitemaps.", engine: "client", free: true, status: "Functional" },
  { id: "og-checker", name: "Open Graph Checker", category: "Website", slug: "open-graph-checker", desc: "Validate Open Graph tags.", engine: "backend", free: true, status: "Functional" },
  { id: "og-generator", name: "Open Graph Generator", category: "Website", slug: "open-graph-generator", desc: "Generate Open Graph meta tags.", engine: "client", free: true, status: "Functional" },
  { id: "twitter-card", name: "Twitter Card Generator", category: "Website", slug: "twitter-card-generator", desc: "Generate Twitter Card meta tags.", engine: "client", free: true, status: "Functional" },
  { id: "mobile-friendly", name: "Mobile-Friendly Test", category: "Website", slug: "mobile-friendly-test", desc: "Check mobile responsiveness signals.", engine: "backend", free: true, status: "Functional" },
  { id: "video-downloader", name: "Video Downloader", category: "Website", slug: "video-downloader", desc: "Download from authorized sources only.", engine: "backend", free: true, status: "Functional" },
  { id: "facebook-video", name: "Facebook Video Downloader", category: "Website", slug: "facebook-video-downloader", desc: "Authorized Facebook video downloads only.", engine: "backend", free: true, status: "Functional" },
  { id: "instagram-video", name: "Instagram Video Downloader", category: "Website", slug: "instagram-video-downloader", desc: "Authorized Instagram downloads only.", engine: "backend", free: true, status: "Functional" },
  { id: "robots-txt", name: "Robots.txt Generator", category: "Website", slug: "robots-txt-generator", desc: "Create and validate robots.txt.", engine: "client", free: true, status: "Functional" },
  { id: "url-shortener", name: "URL Shortener", category: "Website", slug: "url-shortener", desc: "Shorten URLs (requires backend).", engine: "backend", free: true, status: "Functional" },
  { id: "html-viewer", name: "HTML Viewer", category: "Website", slug: "html-viewer", desc: "Safely preview HTML.", engine: "client", free: true, status: "Functional" },
  { id: "tiktok-video", name: "TikTok Video Downloader", category: "Website", slug: "tiktok-video-downloader", desc: "Authorized TikTok downloads only.", engine: "backend", free: true, status: "Functional" },
  { id: "ptcl-speed", name: "PTCL Speed Test", category: "Website", slug: "ptcl-speed-test", desc: "Network speed test reference.", engine: "client", free: true, status: "Functional" },

  // G. Website Tracking (9)
  { id: "server-status", name: "Server Status Checker", category: "Tracking", slug: "server-status-checker", desc: "Check HTTP status and response time.", engine: "backend", free: true, status: "Functional" },
  { id: "google-cache", name: "Google Cache Checker", category: "Tracking", slug: "google-cache-checker", desc: "View cached versions (via Google).", engine: "backend", free: true, status: "Functional" },
  { id: "page-authority", name: "Page Authority Checker", category: "Tracking", slug: "page-authority-checker", desc: "Third-party page authority metrics.", engine: "backend", free: true, status: "Functional" },
  { id: "google-index", name: "Google Index Checker", category: "Tracking", slug: "google-index-checker", desc: "Check if a page is indexed.", engine: "backend", free: true, status: "Functional" },
  { id: "alexa-rank", name: "Alexa Rank Checker", category: "Tracking", slug: "alexa-rank-checker", desc: "Historical ranking reference (Alexa discontinued).", engine: "backend", free: true, status: "Functional" },
  { id: "redirect-checker", name: "Redirect Checker", category: "Tracking", slug: "redirect-checker", desc: "Follow redirect chains.", engine: "backend", free: true, status: "Functional" },
  { id: "facebook-id", name: "Facebook ID Finder", category: "Tracking", slug: "facebook-id-finder", desc: "Find public Facebook IDs.", engine: "backend", free: true, status: "Functional" },
  { id: "geo-ip", name: "GEO IP Locator", category: "Tracking", slug: "geo-ip-locator", desc: "Approximate location from IP.", engine: "backend", free: true, status: "Functional" },
  { id: "what-is-my-browser", name: "What Is My Browser", category: "Tracking", slug: "what-is-my-browser", desc: "Detect browser and OS details.", engine: "client", free: true, status: "Functional" },
  { id: "is-it-down", name: "Is It Down", category: "Tracking", slug: "is-it-down", desc: "Check if a website is down.", engine: "backend", free: true, status: "Functional" },

  // H. Domain Tools (6)
  { id: "domain-age", name: "Domain Age Checker", category: "Domain", slug: "domain-age-checker", desc: "Estimate domain registration age.", engine: "backend", free: true, status: "Functional" },
  { id: "domain-authority", name: "Domain Authority Checker", category: "Domain", slug: "domain-authority-checker", desc: "Third-party DA metrics.", engine: "backend", free: true, status: "Functional" },
  { id: "domain-hosting", name: "Domain Hosting Checker", category: "Domain", slug: "domain-hosting-checker", desc: "DNS and hosting information.", engine: "backend", free: true, status: "Functional" },
  { id: "bulk-domain-rating", name: "Bulk Domain Rating Checker", category: "Domain", slug: "bulk-domain-rating-checker", desc: "Bulk third-party ratings.", engine: "backend", free: true, status: "Functional" },
  { id: "index-pages", name: "Index Pages Checker", category: "Domain", slug: "index-pages-checker", desc: "Estimate indexed pages.", engine: "backend", free: true, status: "Functional" },
  { id: "spam-score", name: "Spam Score Checker", category: "Domain", slug: "spam-score-checker", desc: "Third-party spam score.", engine: "backend", free: true, status: "Functional" },

  // I. Meta Tag Tools (2)
  { id: "meta-analyzer", name: "Meta Tags Analyzer", category: "Meta", slug: "meta-tags-analyzer", desc: "Analyze existing meta tags.", engine: "client", free: true, status: "Functional" },
  { id: "meta-generator", name: "Meta Tag Generator", category: "Meta", slug: "meta-tag-generator", desc: "Generate title, description, and meta tags.", engine: "client", free: true, status: "Functional" },

  // J. PDF Tools (21)
  { id: "merge-pdf", name: "Merge PDF", category: "PDF", slug: "merge-pdf", desc: "Combine multiple PDFs.", engine: "client/backend", free: true, status: "Functional" },
  { id: "rotate-pdf", name: "Rotate PDF", category: "PDF", slug: "rotate-pdf", desc: "Rotate PDF pages.", engine: "client/backend", free: true, status: "Functional" },
  { id: "unlock-pdf", name: "Unlock PDF", category: "PDF", slug: "unlock-pdf", desc: "Remove password from PDF (when permitted).", engine: "backend", free: true, status: "Functional" },
  { id: "lock-pdf", name: "Lock PDF", category: "PDF", slug: "lock-pdf", desc: "Password-protect a PDF.", engine: "client/backend", free: true, status: "Functional" },
  { id: "pdf-to-word", name: "PDF to Word", category: "PDF", slug: "pdf-to-word", desc: "Convert PDF to Word.", engine: "backend", free: true, status: "Functional" },
  { id: "word-to-pdf", name: "Word to PDF", category: "PDF", slug: "word-to-pdf", desc: "Convert Word to PDF.", engine: "backend", free: true, status: "Functional" },
  { id: "pdf-to-jpg", name: "PDF to JPG", category: "PDF", slug: "pdf-to-jpg", desc: "Convert PDF pages to images.", engine: "client/backend", free: true, status: "Functional" },
  { id: "ppt-to-pdf", name: "PowerPoint to PDF", category: "PDF", slug: "powerpoint-to-pdf", desc: "Convert PPT to PDF.", engine: "backend", free: true, status: "Functional" },
  { id: "compress-pdf", name: "Compress PDF", category: "PDF", slug: "compress-pdf", desc: "Reduce PDF file size.", engine: "backend", free: true, status: "Functional" },
  { id: "excel-to-pdf", name: "Excel to PDF", category: "PDF", slug: "excel-to-pdf", desc: "Convert Excel to PDF.", engine: "backend", free: true, status: "Functional" },
  { id: "split-pdf", name: "Split PDF", category: "PDF", slug: "split-pdf", desc: "Split PDF into separate files.", engine: "client/backend", free: true, status: "Functional" },
  { id: "compress-pdf-50kb", name: "Compress PDF to 50KB", category: "PDF", slug: "compress-pdf-50kb", desc: "Target PDF size ~50KB.", engine: "backend", free: true, status: "Functional" },
  { id: "compress-pdf-100kb", name: "Compress PDF to 100KB", category: "PDF", slug: "compress-pdf-100kb", desc: "Target PDF size ~100KB.", engine: "backend", free: true, status: "Functional" },
  { id: "compress-pdf-150kb", name: "Compress PDF to 150KB", category: "PDF", slug: "compress-pdf-150kb", desc: "Target PDF size ~150KB.", engine: "backend", free: true, status: "Functional" },
  { id: "compress-pdf-200kb", name: "Compress PDF to 200KB", category: "PDF", slug: "compress-pdf-200kb", desc: "Target PDF size ~200KB.", engine: "backend", free: true, status: "Functional" },
  { id: "resize-pdf-200kb", name: "Resize PDF to 200KB", category: "PDF", slug: "resize-pdf-200kb", desc: "Resize PDF toward 200KB.", engine: "backend", free: true, status: "Functional" },
  { id: "compress-pdf-300kb", name: "Compress PDF to 300KB", category: "PDF", slug: "compress-pdf-300kb", desc: "Target PDF size ~300KB.", engine: "backend", free: true, status: "Functional" },
  { id: "compress-pdf-500kb", name: "Compress PDF to 500KB", category: "PDF", slug: "compress-pdf-500kb", desc: "Target PDF size ~500KB.", engine: "backend", free: true, status: "Functional" },
  { id: "compress-pdf-1mb", name: "Compress PDF to 1MB", category: "PDF", slug: "compress-pdf-1mb", desc: "Target PDF size ~1MB.", engine: "backend", free: true, status: "Functional" },
  { id: "compress-pdf-2mb", name: "Compress PDF to 2MB", category: "PDF", slug: "compress-pdf-2mb", desc: "Target PDF size ~2MB.", engine: "backend", free: true, status: "Functional" },
  { id: "pdf-to-zip", name: "PDF to ZIP", category: "PDF", slug: "pdf-to-zip", desc: "Package PDF(s) into a ZIP.", engine: "client", free: true, status: "Functional" },

  // K. Development (1)
  { id: "json-viewer", name: "JSON Viewer", category: "Development", slug: "json-viewer", desc: "Format, validate, and highlight JSON.", engine: "client", free: true, status: "Functional" },

  // L. Calculators (2)
  { id: "age-calculator", name: "Age Calculator", category: "Calculator", slug: "age-calculator", desc: "Calculate age from date of birth.", engine: "client", free: true, status: "Functional" },
  { id: "hours-calculator", name: "Hours Calculator", category: "Calculator", slug: "hours-calculator", desc: "Calculate hours between times.", engine: "client", free: true, status: "Functional" },

  // M. Other Tools (4)
  { id: "credit-card-test", name: "Credit Card Test Data Generator", category: "Other", slug: "credit-card-test-data", desc: "Generate clearly marked non-functional test card numbers.", engine: "client", free: true, status: "Functional" },
  { id: "fake-name", name: "Fake Name Generator", category: "Other", slug: "fake-name-generator", desc: "Generate fictional sample names.", engine: "client", free: true, status: "Functional" },
  { id: "text-to-binary", name: "Text to Binary", category: "Other", slug: "text-to-binary", desc: "Convert text to binary.", engine: "client", free: true, status: "Functional" },
  { id: "binary-to-text", name: "Binary to Text", category: "Other", slug: "binary-to-text", desc: "Convert binary to text.", engine: "client", free: true, status: "Functional" }
];

// Categories for navigation
const CATEGORIES = [
  { name: "Text Tools", slug: "text", count: 19 },
  { name: "Design Studio", slug: "design", count: 8 },
  { name: "Image Tools", slug: "image", count: 15 },
  { name: "Keyword Research", slug: "keyword", count: 5 },
  { name: "Backlink Tools", slug: "backlink", count: 2 },
  { name: "Website Tools", slug: "website", count: 17 },
  { name: "Tracking Tools", slug: "tracking", count: 10 },
  { name: "Domain Tools", slug: "domain", count: 6 },
  { name: "Meta Tools", slug: "meta", count: 2 },
  { name: "PDF Tools", slug: "pdf", count: 21 },
  { name: "Development", slug: "development", count: 1 },
  { name: "Calculators", slug: "calculator", count: 2 },
  { name: "Other Tools", slug: "other", count: 4 }
];

function getTool(slug) {
  return TOOLS.find(t => t.slug === slug);
}

function searchTools(q) {
  if (!q) return [];
  q = q.toLowerCase();
  return TOOLS.filter(t =>
    t.name.toLowerCase().includes(q) ||
    t.desc.toLowerCase().includes(q) ||
    t.category.toLowerCase().includes(q)
  ).slice(0, 12);
}
