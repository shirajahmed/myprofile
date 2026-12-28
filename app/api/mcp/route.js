import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { projects } from "../../utils/projectsData";
import { toolSeoEntries } from "../../utils/toolsSeoData";
import { blogPosts } from "../../utils/blogData";

const SITE_URL = "https://shirajahmed.com";
const SERVER_INFO = {
  name: "shirajahmed-portfolio-mcp",
  version: "1.0.0",
};
const PROTOCOL_VERSION = "2024-11-05";

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Accept, Mcp-Session-Id",
};

const HTTP_STATUS_MAP = {
  200: "OK — The request succeeded.",
  201: "Created — A new resource was created successfully.",
  204: "No Content — Succeeded with no response body.",
  301: "Moved Permanently — Resource moved to a new canonical URL.",
  302: "Found — Temporary redirect.",
  304: "Not Modified — Cached copy is still fresh.",
  400: "Bad Request — Invalid syntax or missing parameters.",
  401: "Unauthorized — Authentication is missing or invalid.",
  403: "Forbidden — Authenticated, but lacks permission.",
  404: "Not Found — The requested resource does not exist.",
  405: "Method Not Allowed — HTTP method is unsupported for this route.",
  409: "Conflict — Request conflicts with current server state.",
  422: "Unprocessable Entity — Semantic validation error.",
  429: "Too Many Requests — Client exceeded rate limits.",
  500: "Internal Server Error — Unexpected server failure.",
  502: "Bad Gateway — Invalid response from upstream server.",
  503: "Service Unavailable — Server temporarily overloaded or down.",
  504: "Gateway Timeout — Upstream server did not respond in time.",
};

const PROFILE_SUMMARY = {
  name: "Shiraj Ahmed Laskar",
  title:
    "Senior Frontend & Full-Stack Web Developer | Shopify & AI Workflow Specialist",
  experience: "4+ years",
  availability: "Open to Freelance, Consulting, Relocation & Remote (India / Global)",
  website: SITE_URL,
  toolsHub: `${SITE_URL}/tools`,
  projectsPage: `${SITE_URL}/projects`,
  blogPage: `${SITE_URL}/blog`,
  email: "shirajahmedlaskar@gmail.com",
  phone: "+91 8254038057",
  github: "https://github.com/shirajahmed",
  linkedin: "https://www.linkedin.com/in/shirajahmed/",
  skills: [
    "Next.js (App Router / SSR)",
    "React.js",
    "TypeScript",
    "Tailwind CSS",
    "Shopify Liquid & Online Store 2.0",
    "Shopify Embedded Apps (Polaris, App Bridge)",
    "AI Workflows (RAG, MCP, LLM APIs, Gemini CLI)",
    "Node.js",
    "PHP",
    "PostgreSQL",
    "MySQL",
    "MongoDB",
    "Razorpay / Paytm / PhonePe Gateways",
    "Technical SEO & Core Web Vitals",
  ],
  counts: {
    freeOnlineTools: toolSeoEntries.length,
    curatedProjects: projects.length,
    blogGuides: blogPosts.length,
  },
};

function stripHtml(html) {
  return String(html || "")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function escapeHtmlAttr(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function textResult(data, link) {
  const payload =
    typeof data === "string" ? data : JSON.stringify(data, null, 2);
  const text = link ? `${payload}\n\nInteractive UI: ${link}` : payload;
  return {
    content: [{ type: "text", text }],
  };
}

function errorResult(message) {
  return {
    isError: true,
    content: [{ type: "text", text: `Error: ${message}` }],
  };
}

function describeCronField(val, label, min, max) {
  if (val === "*") return `every ${label}`;
  if (val.startsWith("*/")) {
    return `every ${val.slice(2)} ${label}s`;
  }
  return `${label} ${val} (${min}-${max})`;
}

const TOOL_DEFINITIONS = [
  {
    name: "get_profile_summary",
    description:
      "Get Shiraj Ahmed Laskar's profile, skills, availability, contact details, and site stats.",
    inputSchema: { type: "object", properties: {} },
  },
  {
    name: "search_projects",
    description:
      "Search and filter 80 curated portfolio projects (SaaS, Shopify Stores & Apps, React/Next.js, WordPress, Extensions).",
    inputSchema: {
      type: "object",
      properties: {
        query: { type: "string", description: "Keyword, client, or tech stack." },
        category: {
          type: "string",
          description:
            "Optional category: ai, shopify-app, shopify, react, wordpress, landing-page, backend, extensions.",
        },
        scope: {
          type: "string",
          enum: ["Office", "Personal"],
          description: "Optional scope filter.",
        },
        limit: { type: "number", description: "Max results (default 10, max 25)." },
      },
    },
  },
  {
    name: "search_tools",
    description:
      "Discover any of the 58 free client-side tools on shirajahmed.com/tools.",
    inputSchema: {
      type: "object",
      properties: {
        query: { type: "string", description: "Keyword such as json, jwt, rag, shopify, invoice." },
        category: { type: "string", description: "Optional category name." },
      },
    },
  },
  {
    name: "search_blog",
    description:
      "Search technical essays and 58 step-by-step tool guides on shirajahmed.com/blog.",
    inputSchema: {
      type: "object",
      properties: {
        query: { type: "string", description: "Topic or tool keyword." },
        limit: { type: "number", description: "Max results (default 10, max 25)." },
      },
    },
  },
  {
    name: "get_blog_post",
    description: "Fetch the full plain-text content of a blog post or tool guide by slug.",
    inputSchema: {
      type: "object",
      properties: {
        slug: { type: "string", description: "Post slug from search_blog." },
      },
      required: ["slug"],
    },
  },
  {
    name: "format_json",
    description: "Validate, format (beautify), or minify a JSON string.",
    inputSchema: {
      type: "object",
      properties: {
        input: { type: "string", description: "Raw JSON string." },
        mode: { type: "string", enum: ["beautify", "minify"], default: "beautify" },
        indent: { type: "number", default: 2 },
      },
      required: ["input"],
    },
  },
  {
    name: "decode_jwt",
    description: "Decode a JWT header, payload claims, and expiration timestamps without verifying signature.",
    inputSchema: {
      type: "object",
      properties: {
        token: { type: "string", description: "JWT string (header.payload.signature)." },
      },
      required: ["token"],
    },
  },
  {
    name: "encode_decode",
    description: "Encode or decode text using Base64, URL component, or HTML entity encoding.",
    inputSchema: {
      type: "object",
      properties: {
        text: { type: "string" },
        format: { type: "string", enum: ["base64", "url", "html"], default: "base64" },
        action: { type: "string", enum: ["encode", "decode"], default: "encode" },
      },
      required: ["text"],
    },
  },
  {
    name: "parse_cron",
    description: "Translate a 5-field cron expression into a plain-English explanation.",
    inputSchema: {
      type: "object",
      properties: {
        expression: { type: "string", description: "Example: */15 9-17 * * 1-5" },
      },
      required: ["expression"],
    },
  },
  {
    name: "convert_timestamp",
    description: "Convert a Unix epoch timestamp (seconds or ms) to ISO/UTC, or an ISO date string to epoch.",
    inputSchema: {
      type: "object",
      properties: {
        value: { type: "string", description: "Unix epoch number or date string." },
      },
      required: ["value"],
    },
  },
  {
    name: "generate_id",
    description: "Generate cryptographically random UUID v4 or compact NanoID-style identifiers.",
    inputSchema: {
      type: "object",
      properties: {
        type: { type: "string", enum: ["uuid", "nanoid"], default: "uuid" },
        count: { type: "number", default: 1, description: "Number of IDs (1–20)." },
      },
    },
  },
  {
    name: "generate_password",
    description: "Generate a cryptographically strong random password using Node.js crypto.",
    inputSchema: {
      type: "object",
      properties: {
        length: { type: "number", default: 16, description: "Length (8–64)." },
        symbols: { type: "boolean", default: true },
      },
    },
  },
  {
    name: "convert_text_case",
    description: "Convert text to upper, lower, title, camelCase, snake_case, or kebab-case.",
    inputSchema: {
      type: "object",
      properties: {
        text: { type: "string" },
        target: {
          type: "string",
          enum: ["upper", "lower", "title", "camel", "snake", "kebab"],
          default: "title",
        },
      },
      required: ["text"],
    },
  },
  {
    name: "count_words",
    description: "Count words, characters, sentences, paragraphs, and reading time.",
    inputSchema: {
      type: "object",
      properties: { text: { type: "string" } },
      required: ["text"],
    },
  },
  {
    name: "estimate_prompt_tokens",
    description: "Estimate LLM token count for a prompt or document (~4 chars/token heuristic).",
    inputSchema: {
      type: "object",
      properties: { text: { type: "string" } },
      required: ["text"],
    },
  },
  {
    name: "chunk_text_for_rag",
    description: "Split text into overlapping chunks for RAG ingestion testing.",
    inputSchema: {
      type: "object",
      properties: {
        text: { type: "string" },
        chunkSize: { type: "number", default: 500 },
        overlap: { type: "number", default: 80 },
      },
      required: ["text"],
    },
  },
  {
    name: "calculate_emi",
    description: "Calculate monthly loan EMI, total interest payable, and total repayment amount.",
    inputSchema: {
      type: "object",
      properties: {
        principal: { type: "number", description: "Loan amount." },
        annualRate: { type: "number", description: "Annual interest rate (%)." },
        months: { type: "number", description: "Tenure in months." },
      },
      required: ["principal", "annualRate", "months"],
    },
  },
  {
    name: "calculate_freelance_rate",
    description: "Estimate sustainable hourly and daily freelance rates from target income and expenses.",
    inputSchema: {
      type: "object",
      properties: {
        targetAnnualIncome: { type: "number" },
        annualExpenses: { type: "number", default: 0 },
        taxRatePercent: { type: "number", default: 20 },
        billableHoursPerWeek: { type: "number", default: 25 },
        vacationWeeks: { type: "number", default: 4 },
      },
      required: ["targetAnnualIncome"],
    },
  },
  {
    name: "lookup_http_status",
    description: "Look up the meaning of a common HTTP status code (e.g., 200, 401, 403, 429, 502).",
    inputSchema: {
      type: "object",
      properties: { code: { type: "number" } },
      required: ["code"],
    },
  },
  {
    name: "generate_meta_tags",
    description: "Generate SEO, OpenGraph, and Twitter Card HTML meta tags.",
    inputSchema: {
      type: "object",
      properties: {
        title: { type: "string" },
        description: { type: "string" },
        url: { type: "string" },
        image: { type: "string" },
      },
      required: ["title", "description"],
    },
  },
];

const RESOURCE_DEFINITIONS = [
  {
    uri: "shiraj://profile",
    name: "Shiraj Ahmed Profile",
    description: "Developer bio, skills, services, availability, and contact details.",
    mimeType: "application/json",
  },
  {
    uri: "shiraj://tools",
    name: "58 Free Online Tools Directory",
    description: "Complete list of client-side developer, AI, SEO, creative & productivity tools.",
    mimeType: "application/json",
  },
  {
    uri: "shiraj://projects",
    name: "80 Curated Projects Showcase",
    description: "SaaS, AI, Shopify Stores/Apps, React/Next.js, WordPress & Extension projects.",
    mimeType: "application/json",
  },
  {
    uri: "shiraj://blog",
    name: "Blog & Tool Guides Index",
    description: "Index of all technical articles and 58 How-To/FAQ tool guides.",
    mimeType: "application/json",
  },
];

function executeTool(name, args = {}) {
  switch (name) {
    case "get_profile_summary":
      return textResult(PROFILE_SUMMARY, SITE_URL);

    case "search_projects": {
      const q = String(args.query || "").trim().toLowerCase();
      const cat = String(args.category || "").trim().toLowerCase();
      const scope = args.scope ? String(args.scope) : "";
      const limit = Math.min(25, Math.max(1, Number(args.limit) || 10));

      const matches = projects
        .filter((p) => {
          if (scope && p.scope !== scope) return false;
          if (cat && !(p.category || []).includes(cat)) return false;
          if (!q) return true;
          const hay = [
            p.name,
            p.company,
            p.description,
            ...(p.key_techs || []),
            ...(p.category || []),
          ]
            .join(" ")
            .toLowerCase();
          return hay.includes(q);
        })
        .slice(0, limit)
        .map((p) => ({
          name: p.name,
          company: p.company,
          scope: p.scope,
          visibility: p.visibility,
          featured: Boolean(p.featured),
          categories: p.category,
          techStack: p.key_techs,
          liveUrl: p.deployed_url || null,
          description: p.description,
        }));

      return textResult(
        { count: matches.length, results: matches },
        `${SITE_URL}/projects`
      );
    }

    case "search_tools": {
      const q = String(args.query || "").trim().toLowerCase();
      const cat = String(args.category || "").trim().toLowerCase();
      const matches = toolSeoEntries
        .filter((t) => {
          if (cat && !t.category.toLowerCase().includes(cat)) return false;
          if (!q) return true;
          const hay = [t.title, t.category, t.summary, ...(t.tags || [])]
            .join(" ")
            .toLowerCase();
          return hay.includes(q);
        })
        .map((t) => ({
          title: t.title,
          category: t.category,
          url: `${SITE_URL}${t.path}`,
          guideUrl: `${SITE_URL}/blog/${t.slug}`,
          summary: t.summary,
        }));

      return textResult(
        { count: matches.length, results: matches },
        `${SITE_URL}/tools`
      );
    }

    case "search_blog": {
      const q = String(args.query || "").trim().toLowerCase();
      const limit = Math.min(25, Math.max(1, Number(args.limit) || 10));
      const matches = blogPosts
        .filter((post) => {
          if (!q) return true;
          const hay = [
            post.title,
            post.description,
            post.category,
            ...(post.tags || []),
          ]
            .join(" ")
            .toLowerCase();
          return hay.includes(q);
        })
        .slice(0, limit)
        .map((post) => ({
          slug: post.slug,
          title: post.title,
          category: post.category,
          date: post.date,
          url: `${SITE_URL}/blog/${post.slug}`,
          description: post.description,
        }));

      return textResult(
        { count: matches.length, results: matches },
        `${SITE_URL}/blog`
      );
    }

    case "get_blog_post": {
      const post = blogPosts.find((p) => p.slug === args.slug);
      if (!post) return errorResult(`Blog post '${args.slug}' not found.`);
      return textResult(
        {
          title: post.title,
          author: post.author,
          date: post.date,
          category: post.category,
          tags: post.tags,
          url: `${SITE_URL}/blog/${post.slug}`,
          content: stripHtml(post.content),
        },
        `${SITE_URL}/blog/${post.slug}`
      );
    }

    case "format_json": {
      const raw = String(args.input ?? "");
      if (raw.length > 100000) return errorResult("Input exceeds 100KB limit.");
      const parsed = JSON.parse(raw);
      const output =
        args.mode === "minify"
          ? JSON.stringify(parsed)
          : JSON.stringify(parsed, null, Math.min(8, Math.max(0, Number(args.indent) || 2)));
      return textResult(output, `${SITE_URL}/tools/code-tools/json-formatter`);
    }

    case "decode_jwt": {
      const parts = String(args.token || "").trim().split(".");
      if (parts.length < 2) return errorResult("Invalid JWT format.");
      const decodePart = (s) =>
        JSON.parse(Buffer.from(s, "base64url").toString("utf8"));
      const header = decodePart(parts[0]);
      const payload = decodePart(parts[1]);
      return textResult(
        {
          header,
          payload,
          issuedAt: payload.iat ? new Date(payload.iat * 1000).toISOString() : null,
          expiresAt: payload.exp ? new Date(payload.exp * 1000).toISOString() : null,
          note: "Signature is NOT verified by decoding alone.",
        },
        `${SITE_URL}/tools/jwt-decoder`
      );
    }

    case "encode_decode": {
      const text = String(args.text ?? "");
      const format = args.format || "base64";
      const action = args.action || "encode";
      let output = text;
      if (format === "base64") {
        output =
          action === "decode"
            ? Buffer.from(text, "base64").toString("utf8")
            : Buffer.from(text, "utf8").toString("base64");
      } else if (format === "url") {
        output =
          action === "decode" ? decodeURIComponent(text) : encodeURIComponent(text);
      } else if (format === "html") {
        output =
          action === "decode"
            ? text
                .replace(/&lt;/g, "<")
                .replace(/&gt;/g, ">")
                .replace(/&quot;/g, '"')
                .replace(/&#39;/g, "'")
                .replace(/&amp;/g, "&")
            : text
                .replace(/&/g, "&amp;")
                .replace(/</g, "&lt;")
                .replace(/>/g, "&gt;")
                .replace(/"/g, "&quot;")
                .replace(/'/g, "&#39;");
      }
      return textResult(output, `${SITE_URL}/tools/encoder-decoder`);
    }

    case "parse_cron": {
      const fields = String(args.expression || "").trim().split(/\s+/);
      if (fields.length !== 5) {
        return errorResult("Expected a 5-field cron expression (min hour dom month dow).");
      }
      const [min, hour, dom, month, dow] = fields;
      return textResult(
        {
          expression: fields.join(" "),
          summary: [
            describeCronField(min, "minute", 0, 59),
            describeCronField(hour, "hour", 0, 23),
            describeCronField(dom, "day of month", 1, 31),
            describeCronField(month, "month", 1, 12),
            describeCronField(dow, "day of week", 0, 6),
          ].join(", "),
        },
        `${SITE_URL}/tools/cron-parser`
      );
    }

    case "convert_timestamp": {
      const raw = String(args.value || "").trim();
      if (/^-?\d+$/.test(raw)) {
        const num = Number(raw);
        const ms = raw.replace("-", "").length <= 10 ? num * 1000 : num;
        const date = new Date(ms);
        return textResult(
          {
            input: raw,
            unitDetected: raw.replace("-", "").length <= 10 ? "seconds" : "milliseconds",
            isoUtc: date.toISOString(),
            unixSeconds: Math.floor(ms / 1000),
            unixMilliseconds: ms,
          },
          `${SITE_URL}/tools/timestamp-converter`
        );
      }
      const parsed = new Date(raw);
      if (Number.isNaN(parsed.getTime())) {
        return errorResult("Could not parse timestamp or date string.");
      }
      return textResult(
        {
          input: raw,
          isoUtc: parsed.toISOString(),
          unixSeconds: Math.floor(parsed.getTime() / 1000),
          unixMilliseconds: parsed.getTime(),
        },
        `${SITE_URL}/tools/timestamp-converter`
      );
    }

    case "generate_id": {
      const count = Math.min(20, Math.max(1, Number(args.count) || 1));
      const type = args.type === "nanoid" ? "nanoid" : "uuid";
      const alphabet =
        "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz_-";
      const ids = Array.from({ length: count }, () => {
        if (type === "uuid") return crypto.randomUUID();
        let out = "";
        for (let i = 0; i < 21; i++) {
          out += alphabet[crypto.randomInt(0, alphabet.length)];
        }
        return out;
      });
      return textResult({ type, ids }, `${SITE_URL}/tools/id-generator`);
    }

    case "generate_password": {
      const length = Math.min(64, Math.max(8, Number(args.length) || 16));
      const chars =
        "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789" +
        (args.symbols === false ? "" : "!@#$%^&*()-_=+[]{}");
      let pwd = "";
      for (let i = 0; i < length; i++) {
        pwd += chars[crypto.randomInt(0, chars.length)];
      }
      return textResult(
        { length, password: pwd },
        `${SITE_URL}/tools/password-generator`
      );
    }

    case "convert_text_case": {
      const text = String(args.text ?? "");
      const target = args.target || "title";
      const words = text
        .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
        .split(/[\s_-]+/)
        .filter(Boolean);
      let output = text;
      if (target === "upper") output = text.toUpperCase();
      else if (target === "lower") output = text.toLowerCase();
      else if (target === "title") {
        output = words
          .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
          .join(" ");
      } else if (target === "camel") {
        output = words
          .map((w, i) =>
            i === 0
              ? w.toLowerCase()
              : w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()
          )
          .join("");
      } else if (target === "snake") {
        output = words.map((w) => w.toLowerCase()).join("_");
      } else if (target === "kebab") {
        output = words.map((w) => w.toLowerCase()).join("-");
      }
      return textResult(output, `${SITE_URL}/tools/case-converter`);
    }

    case "count_words": {
      const text = String(args.text ?? "");
      const words = text.trim() ? text.trim().split(/\s+/).length : 0;
      const sentences = text.trim()
        ? text.split(/[.!?]+/).filter((s) => s.trim()).length
        : 0;
      const paragraphs = text.trim()
        ? text.split(/\n\s*\n/).filter((p) => p.trim()).length
        : 0;
      return textResult(
        {
          words,
          characters: text.length,
          charactersNoSpaces: text.replace(/\s/g, "").length,
          sentences,
          paragraphs,
          estimatedReadingMinutes: Math.max(1, Math.ceil(words / 200)),
        },
        `${SITE_URL}/tools/word-counter`
      );
    }

    case "estimate_prompt_tokens": {
      const text = String(args.text ?? "");
      const chars = text.length;
      const words = text.trim() ? text.trim().split(/\s+/).length : 0;
      const estimatedTokens = Math.ceil(chars / 4);
      return textResult(
        {
          characters: chars,
          words,
          estimatedTokens,
          note: "Heuristic estimate (~4 characters per token for English text).",
        },
        `${SITE_URL}/tools/prompt-token-estimator`
      );
    }

    case "chunk_text_for_rag": {
      const text = String(args.text ?? "");
      const size = Math.max(50, Number(args.chunkSize) || 500);
      const overlap = Math.min(size - 10, Math.max(0, Number(args.overlap) || 80));
      const chunks = [];
      let start = 0;
      while (start < text.length && chunks.length < 50) {
        const end = Math.min(text.length, start + size);
        chunks.push({ index: chunks.length, start, end, text: text.slice(start, end) });
        if (end >= text.length) break;
        start = end - overlap;
      }
      return textResult(
        { totalChunks: chunks.length, chunkSize: size, overlap, chunks },
        `${SITE_URL}/tools/rag-chunk-visualizer`
      );
    }

    case "calculate_emi": {
      const P = Number(args.principal);
      const r = Number(args.annualRate) / 12 / 100;
      const n = Number(args.months);
      if (!(P > 0 && n > 0 && r >= 0)) {
        return errorResult("principal and months must be > 0, annualRate >= 0.");
      }
      const emi =
        r === 0 ? P / n : (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
      const totalPayment = emi * n;
      const totalInterest = totalPayment - P;
      return textResult(
        {
          monthlyEmi: Number(emi.toFixed(2)),
          totalInterest: Number(totalInterest.toFixed(2)),
          totalPayment: Number(totalPayment.toFixed(2)),
        },
        `${SITE_URL}/tools/emi-calculator`
      );
    }

    case "calculate_freelance_rate": {
      const income = Number(args.targetAnnualIncome);
      const expenses = Number(args.annualExpenses) || 0;
      const tax = Math.min(70, Math.max(0, Number(args.taxRatePercent) ?? 20)) / 100;
      const hoursPerWeek = Math.max(1, Number(args.billableHoursPerWeek) || 25);
      const vacationWeeks = Math.min(20, Math.max(0, Number(args.vacationWeeks) || 4));
      const workingWeeks = 52 - vacationWeeks;
      const billableHours = workingWeeks * hoursPerWeek;
      const grossNeeded = (income + expenses) / (1 - tax);
      const hourlyRate = grossNeeded / billableHours;
      return textResult(
        {
          billableHoursPerYear: billableHours,
          grossAnnualRevenueNeeded: Math.round(grossNeeded),
          recommendedHourlyRate: Number(hourlyRate.toFixed(2)),
          recommendedDayRate8h: Number((hourlyRate * 8).toFixed(2)),
        },
        `${SITE_URL}/tools/freelance-rate-calculator`
      );
    }

    case "lookup_http_status": {
      const code = Number(args.code);
      const meaning =
        HTTP_STATUS_MAP[code] || "Status code not in quick reference; check full tool.";
      return textResult(
        { code, meaning },
        `${SITE_URL}/tools/http-status-codes`
      );
    }

    case "generate_meta_tags": {
      const title = escapeHtmlAttr(args.title);
      const desc = escapeHtmlAttr(args.description);
      const url = args.url ? escapeHtmlAttr(args.url) : SITE_URL;
      const image = args.image ? escapeHtmlAttr(args.image) : `${SITE_URL}/shirajahmed.png`;
      const html = [
        `<title>${title}</title>`,
        `<meta name="description" content="${desc}" />`,
        `<link rel="canonical" href="${url}" />`,
        `<meta property="og:title" content="${title}" />`,
        `<meta property="og:description" content="${desc}" />`,
        `<meta property="og:url" content="${url}" />`,
        `<meta property="og:image" content="${image}" />`,
        `<meta name="twitter:card" content="summary_large_image" />`,
        `<meta name="twitter:title" content="${title}" />`,
        `<meta name="twitter:description" content="${desc}" />`,
        `<meta name="twitter:image" content="${image}" />`,
      ].join("\n");
      return textResult(html, `${SITE_URL}/tools/meta-tag-generator`);
    }

    default:
      return errorResult(`Unknown tool: ${name}`);
  }
}

function readResource(uri) {
  switch (uri) {
    case "shiraj://profile":
      return PROFILE_SUMMARY;
    case "shiraj://tools":
      return toolSeoEntries.map((t) => ({
        title: t.title,
        category: t.category,
        url: `${SITE_URL}${t.path}`,
        guideUrl: `${SITE_URL}/blog/${t.slug}`,
        summary: t.summary,
      }));
    case "shiraj://projects":
      return projects.map((p) => ({
        name: p.name,
        company: p.company,
        scope: p.scope,
        visibility: p.visibility,
        featured: Boolean(p.featured),
        categories: p.category,
        techStack: p.key_techs,
        liveUrl: p.deployed_url || null,
        description: p.description,
      }));
    case "shiraj://blog":
      return blogPosts.map((p) => ({
        slug: p.slug,
        title: p.title,
        category: p.category,
        date: p.date,
        url: `${SITE_URL}/blog/${p.slug}`,
      }));
    default:
      return null;
  }
}

function jsonRpcResponse(id, result) {
  return NextResponse.json(
    { jsonrpc: "2.0", id, result },
    { headers: CORS_HEADERS }
  );
}

function jsonRpcError(id, code, message) {
  return NextResponse.json(
    { jsonrpc: "2.0", id, error: { code, message } },
    { status: code === -32700 ? 400 : 200, headers: CORS_HEADERS }
  );
}

export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: CORS_HEADERS });
}

export async function GET() {
  return NextResponse.json(
    {
      name: SERVER_INFO.name,
      version: SERVER_INFO.version,
      protocolVersion: PROTOCOL_VERSION,
      transport: "streamable-http",
      endpoint: `${SITE_URL}/api/mcp`,
      discovery: `${SITE_URL}/.well-known/mcp.json`,
      description:
        "Public read-only & stateless MCP server exposing Shiraj Ahmed Laskar's portfolio (80 projects), 58 free online tools directory, 61 technical guides, and 15 runnable developer/utility tools.",
      toolsCount: TOOL_DEFINITIONS.length,
      resourcesCount: RESOURCE_DEFINITIONS.length,
    },
    { headers: CORS_HEADERS }
  );
}

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return jsonRpcError(null, -32700, "Parse error: invalid JSON");
  }

  const { id = null, method, params = {} } = body || {};

  if (!method || typeof method !== "string") {
    return jsonRpcError(id, -32600, "Invalid Request: missing method");
  }

  try {
    switch (method) {
      case "initialize":
        return jsonRpcResponse(id, {
          protocolVersion: PROTOCOL_VERSION,
          capabilities: {
            tools: { listChanged: false },
            resources: { listChanged: false },
          },
          serverInfo: SERVER_INFO,
        });

      case "notifications/initialized":
        return new NextResponse(null, { status: 204, headers: CORS_HEADERS });

      case "ping":
        return jsonRpcResponse(id, {});

      case "tools/list":
        return jsonRpcResponse(id, { tools: TOOL_DEFINITIONS });

      case "tools/call": {
        if (!params.name) {
          return jsonRpcError(id, -32602, "Invalid params: missing tool name");
        }
        const toolOutput = executeTool(params.name, params.arguments || {});
        return jsonRpcResponse(id, toolOutput);
      }

      case "resources/list":
        return jsonRpcResponse(id, { resources: RESOURCE_DEFINITIONS });

      case "resources/read": {
        const data = readResource(params.uri);
        if (!data) {
          return jsonRpcError(id, -32002, `Resource not found: ${params.uri}`);
        }
        return jsonRpcResponse(id, {
          contents: [
            {
              uri: params.uri,
              mimeType: "application/json",
              text: JSON.stringify(data, null, 2),
            },
          ],
        });
      }

      default:
        return jsonRpcError(id, -32601, `Method not found: ${method}`);
    }
  } catch (err) {
    return jsonRpcResponse(
      id,
      errorResult(err?.message || "Unexpected error while executing MCP request")
    );
  }
}
