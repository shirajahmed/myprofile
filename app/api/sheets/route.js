import { NextResponse } from "next/server";

const API_KEY = process.env.GOOGLE_SHEETS_API_KEY;
const SHEET_ID = process.env.GOOGLE_SHEET_ID;

export async function GET() {
  try {
    if (!API_KEY || !SHEET_ID) {
      return NextResponse.json(
        { error: "Google Sheets API not configured" },
        { status: 500 }
      );
    }

    const range = "Sheet1!A:B";
    const url = `https://sheets.googleapis.com/v4/spreadsheets/${SHEET_ID}/values/${range}?key=${API_KEY}`;

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`Google Sheets API error: ${response.status}`);
    }

    const data = await response.json();

    if (!data.values || data.values.length === 0) {
      return NextResponse.json({ data: [], message: "No data found" });
    }

    // Skip the header row and convert to question-answer format
    const rows = data.values.slice(1);
    const knowledgeBase = rows
      .map((row, index) => ({
        id: index + 1,
        question: row[0] || "",
        answer: row[1] || "No answer provided",
      }))
      .filter((item) => item.question.trim() !== "");

    return NextResponse.json({ data: knowledgeBase });
  } catch (error) {
    console.error("Error fetching from Google Sheets:", error);
    return NextResponse.json(
      { error: "Failed to fetch data from Google Sheets" },
      { status: 500 }
    );
  }
}

export async function POST() {
  return NextResponse.json(
    { error: "Method not allowed" },
    { status: 405 }
  );
}
