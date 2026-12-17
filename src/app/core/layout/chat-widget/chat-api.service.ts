import { Injectable } from '@angular/core';
import { Lang } from '../../i18n/i18n.models';

/** One message of the conversation, as the widget keeps it and the server receives it. */
export interface ChatTurn {
  role: 'user' | 'assistant';
  content: string;
  /** How many characters of an assistant reply are visible while it types. */
  shown?: number;
}

/** What the chat function answered: the reply, or why there is none. */
export interface ChatAnswer {
  reply?: string;
  rateLimited?: boolean;
}

export const CHAT_ENDPOINT = '/.netlify/functions/chat';

/** Talks to the chat Netlify function. Never throws: a failed call is an answer without reply. */
@Injectable({ providedIn: 'root' })
export class ChatApi {
  /** One call to the chat function; the server already falls back across models. */
  async ask(messages: readonly ChatTurn[], lang: Lang): Promise<ChatAnswer> {
    try {
      const response = await fetch(CHAT_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages, lang }),
      });
      const data = (await response.json().catch(() => ({}))) as { reply?: string; error?: string };
      if (response.ok && data.reply) {
        return { reply: data.reply };
      }
      return { rateLimited: data.error === 'rate_limited' };
    } catch {
      return {};
    }
  }
}
