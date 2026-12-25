import fs from "fs";
import path from "path";

// Define TypeScript interfaces for the tables
export interface Website {
  id: string;
  url: string;
  created_at: string;
  owner_id: string;
  // Older saved scans lack this property and are treated as complete.
  status?: "scanning" | "complete" | "failed";
  mode?: "live" | "demo";
}

export interface Page {
  id: string;
  website_id: string;
  url: string;
  title: string;
}

export interface Issue {
  id: string;
  page_id: string;
  type: string;
  severity: "critical" | "warning" | "passed";
  selector: string;
  html: string;
  context: {
    title?: string;
    heading?: string;
    paragraph?: string;
    filename?: string;
    parent_section?: string;
    prev_sibling?: string;
    next_sibling?: string;
    [key: string]: any;
  };
  status: "open" | "resolved" | "ignored";
}

export interface Fix {
  id: string;
  issue_id: string;
  old_code: string;
  new_code: string;
  confidence: number;
  reason: string;
  approved: boolean | null; // null = pending review
}

interface DatabaseSchema {
  websites: Website[];
  pages: Page[];
  issues: Issue[];
  fixes: Fix[];
}

const DB_FILE = path.join(process.cwd(), "database", "db.json");

// Ensure the directory and file exist
function initDbFile() {
  const dir = path.dirname(DB_FILE);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  if (!fs.existsSync(DB_FILE)) {
    const initialData: DatabaseSchema = {
      websites: [],
      pages: [],
      issues: [],
      fixes: [],
    };
    fs.writeFileSync(DB_FILE, JSON.stringify(initialData, null, 2), "utf8");
  }
}

// Read database
export function readDb(): DatabaseSchema {
  initDbFile();
  try {
    const content = fs.readFileSync(DB_FILE, "utf8");
    return JSON.parse(content);
  } catch (error) {
    console.error("Failed to read database, resetting to empty schema:", error);
    return { websites: [], pages: [], issues: [], fixes: [] };
  }
}

// Write database
export function writeDb(data: DatabaseSchema): void {
  initDbFile();
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), "utf8");
}

// Helper methods to interact with data
export const db = {
  // Websites
  getWebsites: () => readDb().websites,
  getWebsite: (id: string) => readDb().websites.find((w) => w.id === id),
  addWebsite: (website: Website) => {
    const store = readDb();
    store.websites.push(website);
    writeDb(store);
    return website;
  },

  updateWebsiteStatus: (id: string, status: NonNullable<Website["status"]>) => {
    const store = readDb();
    const website = store.websites.find((site) => site.id === id);
    if (!website) return null;
    website.status = status;
    writeDb(store);
    return website;
  },

  // Pages
  getPages: () => readDb().pages,
  getPagesByWebsite: (websiteId: string) => readDb().pages.filter((p) => p.website_id === websiteId),
  getPage: (id: string) => readDb().pages.find((p) => p.id === id),
  addPage: (page: Page) => {
    const store = readDb();
    store.pages.push(page);
    writeDb(store);
    return page;
  },

  updatePageTitle: (id: string, title: string) => {
    const store = readDb();
    const page = store.pages.find((entry) => entry.id === id);
    if (!page) return null;
    page.title = title;
    writeDb(store);
    return page;
  },

  // Issues
  getIssues: () => readDb().issues,
  getIssuesByPage: (pageId: string) => readDb().issues.filter((i) => i.page_id === pageId),
  getIssue: (id: string) => readDb().issues.find((i) => i.id === id),
  addIssue: (issue: Issue) => {
    const store = readDb();
    store.issues.push(issue);
    writeDb(store);
    return issue;
  },
  updateIssueStatus: (id: string, status: "open" | "resolved" | "ignored") => {
    const store = readDb();
    const idx = store.issues.findIndex((i) => i.id === id);
    if (idx !== -1) {
      store.issues[idx].status = status;
      writeDb(store);
      return store.issues[idx];
    }
    return null;
  },

  // Fixes
  getFixes: () => readDb().fixes,
  getFixByIssue: (issueId: string) => readDb().fixes.find((f) => f.issue_id === issueId),
  getFix: (id: string) => readDb().fixes.find((f) => f.id === id),
  addFix: (fix: Fix) => {
    const store = readDb();
    store.fixes.push(fix);
    writeDb(store);
    return fix;
  },
  updateFixApproval: (id: string, approved: boolean | null) => {
    const store = readDb();
    const idx = store.fixes.findIndex((f) => f.id === id);
    if (idx !== -1) {
      store.fixes[idx].approved = approved;
      
      // Automatically update corresponding issue status
      const issueId = store.fixes[idx].issue_id;
      const issueIdx = store.issues.findIndex((i) => i.id === issueId);
      if (issueIdx !== -1) {
        if (approved === true) {
          store.issues[issueIdx].status = "resolved";
        } else if (approved === false) {
          store.issues[issueIdx].status = "ignored";
        } else {
          store.issues[issueIdx].status = "open";
        }
      }
      
      writeDb(store);
      return store.fixes[idx];
    }
    return null;
  },
};
