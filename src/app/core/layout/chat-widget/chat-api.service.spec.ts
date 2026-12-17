import { TestBed } from '@angular/core/testing';
import { CHAT_ENDPOINT, ChatApi } from './chat-api.service';

describe('ChatApi', () => {
  const json = (body: object, status = 200) =>
    new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });

  function answerWith(response: Response | Error) {
    const fetchMock = vi.fn(async () => {
      if (response instanceof Error) throw response;
      return response;
    });
    vi.stubGlobal('fetch', fetchMock);
    return fetchMock;
  }

  const api = () => TestBed.inject(ChatApi);

  afterEach(() => vi.unstubAllGlobals());

  it('posts the messages and the language as JSON to the chat function', async () => {
    const fetchMock = answerWith(json({ reply: 'Hola' }));
    const messages = [
      { role: 'user' as const, content: 'Hi' },
      { role: 'assistant' as const, content: 'Hello' },
    ];

    await api().ask(messages, 'en');

    expect(CHAT_ENDPOINT).toBe('/.netlify/functions/chat');
    expect(fetchMock).toHaveBeenCalledWith('/.netlify/functions/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: '{"messages":[{"role":"user","content":"Hi"},{"role":"assistant","content":"Hello"}],"lang":"en"}',
    });
  });

  it('returns the reply of a successful answer', async () => {
    answerWith(json({ reply: 'Hola' }));
    expect(await api().ask([], 'es')).toEqual({ reply: 'Hola' });
  });

  it('reports rate limiting', async () => {
    answerWith(json({ error: 'rate_limited' }, 502));
    expect(await api().ask([], 'es')).toEqual({ rateLimited: true });
  });

  it('returns no reply for other errors, a reply with an error status or an empty answer', async () => {
    answerWith(json({ error: 'upstream_error' }, 502));
    expect(await api().ask([], 'es')).toEqual({ rateLimited: false });
    answerWith(json({ reply: 'x' }, 500));
    expect(await api().ask([], 'es')).toEqual({ rateLimited: false });
    answerWith(json({}));
    expect(await api().ask([], 'es')).toEqual({ rateLimited: false });
  });

  it('returns no reply when the answer is not JSON', async () => {
    answerWith(new Response('<html>', { status: 200 }));
    expect(await api().ask([], 'es')).toEqual({ rateLimited: false });
  });

  it('returns an empty answer instead of throwing when the network fails', async () => {
    answerWith(new TypeError('offline'));
    expect(await api().ask([], 'es')).toEqual({});
  });
});
