import * as fs from "fs";
import * as path from "path";

const DATA_FILE = path.join(process.cwd(), "bvm-data.json");

const mockEntry1 = {
  question: "Give me the less attendance list for 2026",
  answer: "Notice: Defaulter Less Attendance Report B.Tech. Sem.2 Even Semester, AY 2025-26 Summer – 2026 Examination has been published. [📥 Download Official PDF](https://www.bvmengineering.ac.in/documents/15366_Notice%20for%20Less%20Attendance%20Report%20B.Tech.%20Sem.2%20Even%20Semester,%20AY%202025-26%20Summer%20%E2%80%93%202026%20Examination.pdf)",
  type: "Notice",
  date: new Date().toISOString(),
  link: "https://www.bvmengineering.ac.in/documents/15366_Notice%20for%20Less%20Attendance%20Report%20B.Tech.%20Sem.2%20Even%20Semester,%20AY%202025-26%20Summer%20%E2%80%93%202026%20Examination.pdf"
};

const mockEntry2 = {
  question: "Is there a new exam timetable?",
  answer: "Notice: Mid Semester Exam Timetable May 2026 has been released. [📥 Download Official PDF](https://www.bvmengineering.ac.in/pdfs/exam_timetable_2026.pdf)",
  type: "Notice",
  date: new Date().toISOString(),
  link: "https://www.bvmengineering.ac.in/pdfs/exam_timetable_2026.pdf"
};

let existingData = [];
if (fs.existsSync(DATA_FILE)) {
  existingData = JSON.parse(fs.readFileSync(DATA_FILE, "utf8"));
}

// Add our mock PDFs to the very top of the JSON
existingData.unshift(mockEntry1, mockEntry2);

fs.writeFileSync(DATA_FILE, JSON.stringify(existingData, null, 2));
console.log("Mock PDFs injected successfully.");
