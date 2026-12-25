import { google } from "googleapis";
import { NextResponse } from "next/server";

const sanitizeSheetCell = (val) => {
  const str = String(val).trim();
  // Prevent spreadsheet formula injection (=, +, -, @, tab, CR)
  return /^[=+\-@\t\r]/.test(str) ? `'${str}` : str;
};

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const { name, email, subject, message } = body || {};

  if (
    typeof name !== "string" ||
    typeof email !== "string" ||
    typeof subject !== "string" ||
    typeof message !== "string" ||
    !name.trim() ||
    !email.trim() ||
    !subject.trim() ||
    !message.trim()
  ) {
    return NextResponse.json(
      { error: "All fields are required." },
      { status: 400 },
    );
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    return NextResponse.json(
      { error: "Please provide a valid email address." },
      { status: 400 },
    );
  }

  if (name.length > 100 || email.length > 150 || subject.length > 150 || message.length > 3000) {
    return NextResponse.json(
      { error: "Input exceeds maximum allowed length." },
      { status: 400 },
    );
  }

  if (
    !process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL ||
    !process.env.GOOGLE_PRIVATE_KEY ||
    !process.env.GOOGLE_SHEET_ID_CONTACT_FORM
  ) {
    return NextResponse.json(
      { error: "Contact service is not configured." },
      { status: 500 },
    );
  }

  try {
    // Authenticate with Google Sheets API
    const auth = new google.auth.GoogleAuth({
      credentials: {
        client_email: process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL,
        private_key: process.env.GOOGLE_PRIVATE_KEY.replace(/\\n/g, "\n"),
      },
      scopes: ["https://www.googleapis.com/auth/spreadsheets"],
    });

    const sheets = google.sheets({ version: "v4", auth });

    // Append data to the Google Sheet safely using RAW mode + formula sanitization
    await sheets.spreadsheets.values.append({
      spreadsheetId: process.env.GOOGLE_SHEET_ID_CONTACT_FORM,
      range: "Sheet1!A:E",
      valueInputOption: "RAW",
      requestBody: {
        values: [[
          sanitizeSheetCell(name),
          sanitizeSheetCell(email),
          sanitizeSheetCell(subject),
          sanitizeSheetCell(message),
          new Date().toISOString(),
        ]],
      },
    });

    return NextResponse.json(
      { message: "Message sent successfully!" },
      { status: 200 },
    );
  } catch (error) {
    console.error("Error appending to Google Sheet:", error.message);
    return NextResponse.json(
      { error: "Failed to send message." },
      { status: 500 },
    );
  }
}
