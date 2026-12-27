"use client";

import { useEffect, useRef, useState } from "react";

/*
  The Ask for help form, collected by Netlify Forms.
  Netlify finds this form in the built HTML (out/index.html) when the site is
  deployed. Keep name="ask-for-help", the hidden form-name field, data-netlify
  and the "company" honeypot, or messages will stop arriving.
*/

const MAX = 8 * 1024 * 1024; // Netlify's limit for uploads, all files together
const SLOTS = 3;

const TOPICS = [
  "Developing an idea",
  "Materials and techniques",
  "Installing a work",
  "Feedback on my work",
  "Building a portfolio",
  "Something else",
];

export default function HelpForm({ replyTime }: { replyTime: string }) {
  const formRef = useRef<HTMLFormElement>(null);
  const inputs = useRef<(HTMLInputElement | null)[]>([]);
  const addBtn = useRef<HTMLButtonElement>(null);
  const sentRef = useRef<HTMLDivElement>(null);
  const [names, setNames] = useState<(string | null)[]>(Array(SLOTS).fill(null));
  const [dragging, setDragging] = useState(false);
  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  // Read the chosen file names back from the real file inputs
  const refresh = () => setNames(inputs.current.map((i) => (i && i.files && i.files.length ? i.files[0].name : null)));
  const freeInput = () => inputs.current.find((i) => i && !(i.files && i.files.length)) || null;

  useEffect(() => {
    if (sent) sentRef.current?.focus();
  }, [sent]);

  function clear(slot: number) {
    const input = inputs.current[slot];
    if (input) input.value = "";
    refresh();
    addBtn.current?.focus();
  }

  function onDrop(e: React.DragEvent) {
    e.preventDefault();
    setDragging(false);
    if (typeof DataTransfer === "undefined") return;
    Array.from(e.dataTransfer.files || []).forEach((file) => {
      const free = freeInput();
      if (!free) return;
      const dt = new DataTransfer();
      dt.items.add(file);
      free.files = dt.files;
    });
    refresh();
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("");
    const total = inputs.current.reduce((n, i) => n + (i && i.files && i.files[0] ? i.files[0].size : 0), 0);
    if (total > MAX) {
      setStatus("Your files add up to more than 8 MB. Remove one, or add a link to them instead.");
      return;
    }
    setSending(true);
    try {
      const r = await fetch("/", { method: "POST", body: new FormData(e.currentTarget) });
      if (!r.ok) throw new Error(String(r.status));
      setSent(true);
    } catch {
      setStatus("Your message didn't send. Check your connection and try again.");
    } finally {
      setSending(false);
    }
  }

  function sendAnother() {
    formRef.current?.reset();
    refresh();
    setSent(false);
    // wait for the form to be shown again before focusing it
    requestAnimationFrame(() => formRef.current?.querySelector<HTMLElement>("input:not([type=hidden]), textarea")?.focus());
  }

  const hasFree = names.some((n) => n == null);

  return (
    <div className="help-body">
      <form
        ref={formRef}
        className="help-form"
        id="help-form"
        name="ask-for-help"
        method="POST"
        encType="multipart/form-data"
        data-netlify="true"
        netlify-honeypot="company"
        hidden={sent}
        onSubmit={onSubmit}
      >
        <input type="hidden" name="form-name" value="ask-for-help" />
        <p className="visually-hidden"><label>Leave this empty <input name="company" tabIndex={-1} autoComplete="off" /></label></p>

        <fieldset>
          <legend>What would you like help with?</legend>
          <div className="chips">
            {TOPICS.map((t) => (
              <label key={t} className="chip"><input type="checkbox" name="help_with[]" value={t} /><span>{t}</span></label>
            ))}
          </div>
        </fieldset>

        <div className="fields">
          <label className="field">Name<input type="text" name="name" autoComplete="name" required placeholder="Your name" /></label>
          <label className="field">Email, so I can write back<input type="email" name="email" autoComplete="email" required placeholder="you@example.com" /></label>
          <label className="field">Based in<input type="text" name="based_in" placeholder="City, country" /></label>
          <label className="field">Where can I see your work? (optional)<input type="text" name="link" placeholder="Website, Instagram, portfolio" /></label>
        </div>

        <label className="field">Who you are, and what you&apos;re working on
          <textarea name="message" rows={6} required placeholder="A little about yourself, your project, and where you'd like some help" />
        </label>

        <div>
          <p className="field-label" id="files-label">Show me your project (optional)</p>
          <div
            className={"drop" + (dragging ? " dragging" : "")}
            aria-labelledby="files-label"
            onDragEnter={(e) => { e.preventDefault(); setDragging(true); }}
            onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
            onDragLeave={() => setDragging(false)}
            onDrop={onDrop}
          >
            <button type="button" ref={addBtn} hidden={!hasFree} onClick={() => freeInput()?.click()}>Add a file</button>
            <span className="mono muted">or drop it here. Photos of your work or space, sketches, a PDF. Up to 3 files, 8 MB in total.</span>
            {names.map((_, i) => (
              <input
                key={i}
                ref={(el) => { inputs.current[i] = el; }}
                className="visually-hidden"
                type="file"
                id={`file-${i + 1}`}
                name={`file_${i + 1}`}
                accept="image/*,.pdf"
                tabIndex={-1}
                aria-label={`File ${i + 1}`}
                onChange={refresh}
              />
            ))}
          </div>
          <ul className="file-list" aria-live="polite">
            {names.map((n, i) => n && (
              <li key={i}><span>{n}</span><button type="button" aria-label={`Remove ${n}`} onClick={() => clear(i)}>Remove</button></li>
            ))}
          </ul>
        </div>

        <div className="send-row">
          <button className="btn" type="submit" disabled={sending}>{sending ? "Sending…" : "Send"}</button>
          <span className="mono muted">No need to have it all figured out.</span>
        </div>
        <p className="form-status" role="alert">{status}</p>
      </form>

      <div className="sent" ref={sentRef} tabIndex={-1} hidden={!sent}>
        <p className="mono muted">Message sent</p>
        <p className="big">Thanks for reaching out. I&apos;ll look at your project and write back within {replyTime}.</p>
        <button type="button" onClick={sendAnother}>Send another message</button>
      </div>
    </div>
  );
}
