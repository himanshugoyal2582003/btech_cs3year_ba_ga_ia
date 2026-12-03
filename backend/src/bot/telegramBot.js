const { Project } = require('../models/Project');
const { runAiConcierge } = require('../services/aiConcierge');

const chatHistories = new Map();
let isRunning = false;

function getToken() {
  return (process.env.TELEGRAM_BOT_TOKEN || process.env.Telegram_bot || '').trim();
}

async function tgCall(token, method, body = undefined) {
  const url = `https://api.telegram.org/bot${token}/${method}`;
  const res = await fetch(url, {
    method: body ? 'POST' : 'GET',
    headers: body ? { 'Content-Type': 'application/json' } : undefined,
    body: body ? JSON.stringify(body) : undefined,
  });
  return res.json();
}

async function sendMessage(token, chatId, text) {
  await tgCall(token, 'sendMessage', {
    chat_id: chatId,
    text,
    disable_web_page_preview: true,
  });
}

async function handleUpdate(token, update) {
  const msg = update.message;
  if (!msg || !msg.text) return;

  const chatId = msg.chat.id;
  const text = msg.text.trim();

  if (text === '/start' || text === '/help') {
    await sendMessage(
      token,
      chatId,
      [
        '🔥 Welcome to The Angaar Labs Bot!',
        '',
        'I can answer questions about our studio, show case studies, or book your project discovery call (with Brevo email confirmation).',
        '',
        'Commands:',
        '/services — View our services & starting prices',
        '/work — Browse featured case studies',
        '/book — Start a project booking',
        '/reset — Clear conversation memory',
        '',
        'Or just type anything naturally!',
      ].join('\n')
    );
    return;
  }

  if (text === '/reset') {
    chatHistories.delete(chatId);
    await sendMessage(token, chatId, 'Conversation reset. How can The Angaar Labs help you today?');
    return;
  }

  if (text === '/services') {
    await sendMessage(
      token,
      chatId,
      [
        '⚡ The Angaar Labs — Services:',
        '1. Web Design & UI Systems (2–3 weeks)',
        '2. Full-Stack Web Development — Next.js, React, Node.js (starts ₹9,990 / $999)',
        '3. E-commerce & D2C Storefronts (4–6 weeks)',
        '4. Custom CRMs, Portals & SaaS (5–8 weeks)',
        '5. Brand Identity & Launch (2 weeks)',
        '6. 3 Months Post-Launch Support included on every build',
        '',
        'Reply with /book to start your project!',
      ].join('\n')
    );
    return;
  }

  if (text === '/work') {
    const projects = await Project.find({ isPublished: true })
      .sort({ order: 1 })
      .limit(5)
      .select('title industry result slug')
      .lean();

    if (projects.length === 0) {
      await sendMessage(token, chatId, 'No published projects found yet.');
      return;
    }

    const lines = projects.map(
      (p, i) => `${i + 1}. ${p.title} [${p.industry}]\n   Impact: ${p.result}`
    );
    await sendMessage(token, chatId, ['🚀 Featured Case Studies:', '', ...lines].join('\n'));
    return;
  }

  const promptText =
    text === '/book'
      ? 'I would like to book a project discovery call with The Angaar Labs.'
      : text;

  const history = chatHistories.get(chatId) || [];
  const nextHistory = [...history, { role: 'user', text: promptText }].slice(-12);

  try {
    await tgCall(token, 'sendChatAction', { chat_id: chatId, action: 'typing' });
    const { reply, actionsTaken } = await runAiConcierge(nextHistory);

    nextHistory.push({ role: 'model', text: reply });
    chatHistories.set(chatId, nextHistory);

    let finalText = reply;
    if (actionsTaken?.some((a) => a.tool === 'book_project_enquiry')) {
      finalText += '\n\n✅ Booking saved to CRM & Brevo confirmation email triggered!';
    }
    await sendMessage(token, chatId, finalText);
  } catch (err) {
    console.error('[Telegram] AI error:', err.message);
    await sendMessage(
      token,
      chatId,
      'Sorry, I hit a quick snag reaching Angaar AI. Please try again or email hello@theangaarlabs.com.'
    );
  }
}

async function startTelegramBot() {
  const token = getToken();
  if (!token) {
    console.log('[Telegram] No TELEGRAM_BOT_TOKEN set; bot polling disabled.');
    return;
  }

  try {
    const me = await tgCall(token, 'getMe');
    if (!me.ok) {
      console.warn(
        `[Telegram] Token rejected by Telegram API (${me.description || 'Unauthorized'}). Make sure you paste the full BotFather token (<bot_id>:<secret>).`
      );
      return;
    }
    console.log(`[Telegram] Bot connected as @${me.result.username}`);
  } catch (err) {
    console.warn(`[Telegram] Startup check failed: ${err.message}`);
    return;
  }

  isRunning = true;
  let offset = 0;

  async function poll() {
    while (isRunning) {
      try {
        const res = await tgCall(token, `getUpdates?offset=${offset}&timeout=25`);
        if (res.ok && Array.isArray(res.result)) {
          for (const update of res.result) {
            offset = update.update_id + 1;
            await handleUpdate(token, update);
          }
        }
      } catch (err) {
        console.warn('[Telegram] Poll error:', err.message);
        await new Promise((r) => setTimeout(r, 4000));
      }
    }
  }

  poll();
}

module.exports = { startTelegramBot };
