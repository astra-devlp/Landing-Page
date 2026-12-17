import { TestBed } from '@angular/core/testing';
import { ChatService } from './chat.service';
import { ChatWidget } from './chat-widget';

describe('ChatWidget', () => {
  const reply = (body: object, status = 200) =>
    new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });

  function scriptFetch(...responses: Response[]) {
    const fetchMock = vi.fn(async () => responses.shift()!);
    vi.stubGlobal('fetch', fetchMock);
    return fetchMock;
  }

  function openChat() {
    localStorage.setItem('astra-lang', 'es');
    // jsdom has no scrollTo; the widget calls it to follow new messages.
    Element.prototype.scrollTo = () => undefined;
    // Answers appear at once instead of typing out, so the test reads the final text.
    vi.stubGlobal('matchMedia', () => ({ matches: true }));
    const fixture = TestBed.createComponent(ChatWidget);
    TestBed.inject(ChatService).show();
    fixture.detectChanges();
    // Protected members are the component's public surface for its template.
    return { fixture, chat: fixture.componentInstance as any };
  }

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it('shows the answer from the assistant', async () => {
    scriptFetch(reply({ reply: 'Con **Integraciones de IA** validamos pagos.' }));
    const { fixture, chat } = openChat();

    await chat.send('Quiero validar pagos');
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('validamos pagos');
    expect(chat.error()).toBe('');
  });

  it('asks the server once per message: the server already tries every model', async () => {
    const fetchMock = scriptFetch(reply({ error: 'upstream_error' }, 502));
    const { chat } = openChat();

    await chat.send('Hola');

    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it('says it is busy when the models are rate-limited', async () => {
    scriptFetch(reply({ error: 'rate_limited' }, 502));
    const { chat } = openChat();

    await chat.send('Hola');

    expect(chat.error()).toContain('muchas preguntas');
  });

  it('offers WhatsApp with the question already written when it cannot answer', async () => {
    scriptFetch(reply({ error: 'upstream_error' }, 502));
    const { fixture, chat } = openChat();

    await chat.send('Quiero validar pagos');
    fixture.detectChanges();

    const alert = fixture.nativeElement.querySelector('[role="alert"]') as HTMLElement;
    const link = alert.querySelector('a[href*="wa.me"]') as HTMLAnchorElement;
    expect(link).not.toBeNull();
    expect(decodeURIComponent(link.href)).toContain('Quiero validar pagos');
  });
  describe('request to the chat function (fixed before moving it to a service)', () => {
    it('posts the conversation and the language as JSON to the Netlify function', async () => {
      const fetchMock = scriptFetch(reply({ reply: 'Hola, ¿en qué te ayudo?' }));
      const { chat } = openChat();

      await chat.send('  Quiero una web  ');

      expect(fetchMock).toHaveBeenCalledTimes(1);
      expect(fetchMock).toHaveBeenCalledWith('/.netlify/functions/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [{ role: 'user', content: 'Quiero una web' }],
          lang: 'es',
        }),
      });
    });

    it('sends the whole conversation, assistant replies included, on the next message', async () => {
      const fetchMock = scriptFetch(
        reply({ reply: 'Primera respuesta' }),
        reply({ reply: 'Segunda' }),
      );
      const { chat } = openChat();

      await chat.send('Hola');
      await chat.send('Cuánto cuesta');

      const body = JSON.parse(
        (fetchMock.mock.calls[1] as unknown as [string, RequestInit])[1].body as string,
      );
      expect(body).toEqual({
        messages: [
          { role: 'user', content: 'Hola' },
          { role: 'assistant', content: 'Primera respuesta' },
          { role: 'user', content: 'Cuánto cuesta' },
        ],
        lang: 'es',
      });
    });

    it('cuts the message to 1000 characters before sending it', async () => {
      const fetchMock = scriptFetch(reply({ reply: 'ok' }));
      const { chat } = openChat();

      await chat.send('a'.repeat(1500));

      const body = JSON.parse(
        (fetchMock.mock.calls[0] as unknown as [string, RequestInit])[1].body as string,
      );
      expect(body.messages[0].content).toHaveLength(1000);
    });

    it('does not call the server for an empty message', async () => {
      const fetchMock = scriptFetch();
      const { chat } = openChat();

      await chat.send('   ');

      expect(fetchMock).not.toHaveBeenCalled();
      expect(chat.turns()).toEqual([]);
    });

    it('shows the generic error when the network fails', async () => {
      vi.stubGlobal(
        'fetch',
        vi.fn(async () => Promise.reject(new TypeError('offline'))),
      );
      const { chat } = openChat();

      await chat.send('Hola');

      expect(chat.error()).toBe(chat.copy().error);
      expect(chat.loading()).toBe(false);
    });

    it('shows the generic error when the answer is not JSON', async () => {
      scriptFetch(new Response('<html>oops</html>', { status: 200 }));
      const { chat } = openChat();

      await chat.send('Hola');

      expect(chat.error()).toBe(chat.copy().error);
    });

    it('shows the generic error when the answer is OK but has no reply', async () => {
      scriptFetch(reply({}));
      const { chat } = openChat();

      await chat.send('Hola');

      expect(chat.error()).toBe(chat.copy().error);
      expect(chat.turns()).toEqual([{ role: 'user', content: 'Hola' }]);
    });

    it('ignores a reply that comes with an error status', async () => {
      scriptFetch(reply({ reply: 'no debería verse' }, 500));
      const { chat } = openChat();

      await chat.send('Hola');

      expect(chat.error()).toBe(chat.copy().error);
      expect(chat.turns()).toEqual([{ role: 'user', content: 'Hola' }]);
    });

    it('treats any error other than rate_limited as the generic error', async () => {
      scriptFetch(reply({ error: 'bad_request' }, 400));
      const { chat } = openChat();

      await chat.send('Hola');

      expect(chat.error()).toBe(chat.copy().error);
    });
  });
});
