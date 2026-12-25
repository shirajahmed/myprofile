import { NextResponse } from 'next/server';

const chats = new Map();
const MAX_CHAT_ROOMS = 200;

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const chatId = searchParams.get('chatId')?.trim();

  if (!chatId || chatId.length > 64 || !chats.has(chatId)) {
    return NextResponse.json({ messages: [], users: [] });
  }

  const chat = chats.get(chatId);
  return NextResponse.json({
    messages: chat.messages || [],
    users: Array.from(chat.users || []),
  });
}

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 });
  }

  const { chatId, message, userId, userName } = body || {};

  if (
    typeof chatId !== 'string' ||
    !chatId.trim() ||
    chatId.length > 64 ||
    !message ||
    typeof message !== 'object'
  ) {
    return NextResponse.json({ error: 'Invalid chat payload' }, { status: 400 });
  }

  const cleanChatId = chatId.trim();

  if (!chats.has(cleanChatId)) {
    if (chats.size >= MAX_CHAT_ROOMS) {
      const oldestKey = chats.keys().next().value;
      chats.delete(oldestKey);
    }
    chats.set(cleanChatId, { messages: [], users: new Set() });
    // Auto-delete after 2 days
    setTimeout(() => chats.delete(cleanChatId), 2 * 24 * 60 * 60 * 1000);
  }

  const chat = chats.get(cleanChatId);

  if (message.type === 'join') {
    chat.users.add({
      userId: String(userId || '').slice(0, 64),
      userName: String(userName || 'Anonymous').slice(0, 64),
    });
  } else if (message.type === 'leave') {
    chat.users = new Set(Array.from(chat.users).filter((u) => u.userId !== userId));
  } else {
    chat.messages.push(message);
    // Keep only last 50 messages
    if (chat.messages.length > 50) {
      chat.messages = chat.messages.slice(-50);
    }
  }

  return NextResponse.json({ success: true });
}
