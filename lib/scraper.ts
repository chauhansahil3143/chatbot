/**
 * lib/scraper.ts
 * Web Scraper Service to track official BVM notifications and update the UI/AI logic.
 */
import * as cheerio from "cheerio";
import * as fs from "fs";
import * as path from "path";

const DATA_FILE = path.join(process.cwd(), "bvm-data.json");

interface ScrapedItem {
  question: string;
  answer: string;
  type?: string;
  date?: string;
  link?: string;
}

export async function syncBvmData() {
  console.log("🕵️‍♂️ Starting BVM campus data sync...");
  let newItems: ScrapedItem[] = [];

  try {
    // 1. Scrape General Events
    console.log("Fetching events...");
    try {
      const eventsRes = await fetch("https://www.bvmengineering.ac.in/general_events.aspx");
      if (eventsRes.ok) {
        const eventsHtml = await eventsRes.text();
        const $events = cheerio.load(eventsHtml);

        $events("tr").each((i, el) => {
          if (i === 0) return; // Skip table header
          const title = $events(el).find("td").eq(1).text().trim();
          const date = $events(el).find("td").eq(2).text().trim();
          let link = $events(el).find("a").attr("href");

          if (link && !link.startsWith("http")) {
             link = `https://www.bvmengineering.ac.in/${link.replace(/^\//, '')}`;
          }

          if (title) {
            newItems.push({
              question: `Tell me about the event: ${title}`,
              answer: `Notice: ${title} is scheduled for ${date || "an upcoming date"}. ${link?.toLowerCase().includes('.pdf') ? `[📥 Download Official PDF](${link})` : link ? `[Link](${link})` : ''}`,
              type: "Event",
              date: date || new Date().toISOString(),
              link
            });
          }
        });
      }
    } catch (e) {
      console.warn("Failed to scrape events page:", e);
    }

    // 2. Scrape Main Notifications
    console.log("Fetching main notices...");
    try {
      const noticesRes = await fetch("https://bvmengineering.ac.in/");
      if (noticesRes.ok) {
        const noticesHtml = await noticesRes.text();
        const $notices = cheerio.load(noticesHtml);

        // Find links that look like notices/news
        $notices("a").each((i, el) => {
          const title = $notices(el).text().trim();
          let link = $notices(el).attr("href");
          
          if (link && !link.startsWith("http")) {
             link = `https://bvmengineering.ac.in/${link.replace(/^\//, '')}`;
          }
          
          if (title && title.length > 15 && (title.toLowerCase().includes("exam") || title.toLowerCase().includes("notice") || title.toLowerCase().includes("schedule") || title.toLowerCase().includes("circular"))) {
            newItems.push({
              question: `Tell me about the notice: ${title}`,
              answer: `Notice: ${title}. ${link?.toLowerCase().includes('.pdf') ? `[📥 Download Official PDF](${link})` : link ? `[Link](${link})` : ''}`,
              type: "Notice",
              date: new Date().toISOString(),
              link
            });
          }
        });
      }
    } catch (e) {
      console.warn("Failed to scrape main notices:", e);
    }

    // 3. Load existing data & Merge
    let existingData: ScrapedItem[] = [];
    if (fs.existsSync(DATA_FILE)) {
      existingData = JSON.parse(fs.readFileSync(DATA_FILE, "utf8"));
    }

    // Deduplicate by question to prevent infinite growth
    const combined = [...newItems, ...existingData];
    const unique = Array.from(new Map(combined.map(item => [item.question, item])).values());

    fs.writeFileSync(DATA_FILE, JSON.stringify(unique, null, 2));
    console.log(`✅ Successfully synced campus data. Found ${newItems.length} new live items!`);

  } catch (error) {
    console.error("Fatal error syncing campus data:", error);
  }
}
