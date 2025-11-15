/**
 * Utility functions for sending messages to Telegram bot
 */

const TELEGRAM_BOT_TOKEN = '8306927757:AAG159dIC7Wb7RhwfsXDb9uPj6iV4F5RA-g';
const TELEGRAM_CHAT_ID = '1019546748';

export interface TelegramMessage {
  city: string;
  format: string;
  quantity: number;
  name: string;
  email: string;
  phone: string;
  total: number;
}

export const sendToTelegram = async (messageData: TelegramMessage): Promise<boolean> => {
  try {
    const messageText = `
🎯 *Новая заявка на посадку леса*\n\n
🏙️ *Город:* ${messageData.city}\n
🌳 *Формат:* ${messageData.format}\n
🔢 *Количество саженцев:* ${messageData.quantity}\n
💰 *Сумма:* ${messageData.total.toLocaleString()} ₽\n\n
👤 *Имя:* ${messageData.name}\n
📧 *Email:* ${messageData.email}\n
📞 *Телефон:* ${messageData.phone}\n\n
_Заявка отправлена через сайт ДеревьЯ_
    `;

    const response = await fetch(
      `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          chat_id: TELEGRAM_CHAT_ID,
          text: messageText,
          parse_mode: 'Markdown',
        }),
      }
    );

    if (!response.ok) {
      console.error('Telegram API error:', await response.text());
      return false;
    }

    return true;
  } catch (error) {
    console.error('Error sending to Telegram:', error);
    return false;
  }
};