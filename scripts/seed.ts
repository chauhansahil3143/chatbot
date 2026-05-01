/**
 * scripts/seed.ts
 * ─────────────────────────────────────────────────────────
 * Converts bvm-data.json into vector embeddings and seeds
 * them into Supabase pgvector.
 *
 * Run with:
 *   npx tsx scripts/seed.ts
 * ─────────────────────────────────────────────────────────
 */

import { createClient } from "@supabase/supabase-js";
import { pipeline } from "@xenova/transformers";
import * as fs from "fs";
import * as path from "path";
import * as dotenv from "dotenv";

// Load .env.local
dotenv.config({ path: path.join(process.cwd(), ".env.local") });

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const SUPABASE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY!;

if (!SUPABASE_URL || !SUPABASE_KEY) {
  console.error("❌ Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in .env.local");
  process.exit(1);
}

const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

interface BvmEntry {
  question: string;
  answer: string;
}

async function main() {
  console.log("🚀 Starting BVM knowledge base seeding...\n");

  // 1. Load bvm-data.json
  const dataPath = path.join(process.cwd(), "bvm-data.json");
  const data: BvmEntry[] = JSON.parse(fs.readFileSync(dataPath, "utf8"));
  console.log(`📚 Loaded ${data.length} entries from bvm-data.json`);

  // 2. Load the local embedding model (downloads once from HuggingFace, then cached)
  console.log("\n⏳ Loading embedding model (all-MiniLM-L6-v2)...");
  const embedder = await pipeline("feature-extraction", "Xenova/all-MiniLM-L6-v2");
  console.log("✅ Model ready!\n");

  // 3. Clear existing data so we can re-seed cleanly
  console.log("🗑️  Clearing existing documents...");
  await supabase.from("bvm_documents").delete().neq("id", 0);

  // 4. Embed and insert each entry
  for (let i = 0; i < data.length; i++) {
    const { question, answer } = data[i];
    const content = `Question: ${question}\nAnswer: ${answer}`;

    process.stdout.write(`  [${i + 1}/${data.length}] Embedding: "${question.slice(0, 50)}..." `);

    // Generate embedding
    const output = await embedder(content, { pooling: "mean", normalize: true });
    const embedding = Array.from(output.data as Float32Array);

    // Insert into Supabase
    const { error } = await supabase.from("bvm_documents").insert({
      content,
      question,
      answer,
      embedding,
      metadata: { source: "bvm-data.json", index: i },
    });

    if (error) {
      console.error(`\n❌ Error inserting entry ${i + 1}:`, error.message);
    } else {
      console.log("✅");
    }
  }

  console.log(`\n🎉 Successfully seeded ${data.length} documents into Supabase!`);
  console.log("   Your BVM knowledge base is now a real Vector DB.\n");
}

main().catch((err) => {
  console.error("Fatal error:", err);
  process.exit(1);
});
