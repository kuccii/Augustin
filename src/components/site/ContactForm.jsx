import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { CONTACT_EMAIL } from "@/lib/cv-data";
import { sendContactMessage } from "@/lib/contact";

const EMPTY = { name: "", email: "", subject: "", message: "", website: "" };

export default function ContactForm({ initialSubject = "" }) {
  const send = useServerFn(sendContactMessage);
  const [values, setValues] = useState({ ...EMPTY, subject: initialSubject });
  // idle | sending | sent | error
  const [status, setStatus] = useState({ state: "idle", message: "" });

  const set = (field) => (event) => setValues((v) => ({ ...v, [field]: event.target.value }));

  async function onSubmit(event) {
    event.preventDefault();
    if (status.state === "sending") return;
    setStatus({ state: "sending", message: "" });
    try {
      const result = await send({ data: values });
      if (result.ok) {
        setValues(EMPTY);
        setStatus({ state: "sent", message: "" });
      } else if (result.error === "not_configured") {
        setStatus({ state: "error", message: "The contact form is not available right now." });
      } else {
        setStatus({ state: "error", message: "Your message could not be sent." });
      }
    } catch {
      setStatus({ state: "error", message: "Please check your details and try again." });
    }
  }

  const mailto = `mailto:${CONTACT_EMAIL}${values.subject ? `?subject=${encodeURIComponent(values.subject)}` : ""}`;
  const sending = status.state === "sending";

  if (status.state === "sent") {
    return (
      <div role="status" className="flex min-h-[360px] flex-col items-center justify-center gap-4 text-center">
        <CheckCircle2 className="h-14 w-14 text-brand-ink" aria-hidden="true" />
        <h2 className="font-display text-2xl font-semibold">Message sent</h2>
        <p className="max-w-sm text-muted-foreground">Thank you for reaching out. I will get back to you at the email address you provided.</p>
        <Button variant="outline" onClick={() => setStatus({ state: "idle", message: "" })}>Send another message</Button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <div className="grid gap-5 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="contact-name">Your name</Label>
          <Input id="contact-name" name="name" autoComplete="name" required maxLength={100} value={values.name} onChange={set("name")} disabled={sending} className="h-11" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="contact-email">Your email</Label>
          <Input id="contact-email" name="email" type="email" autoComplete="email" required maxLength={200} value={values.email} onChange={set("email")} disabled={sending} className="h-11" />
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="contact-subject">Subject <span className="font-normal text-muted-foreground">(optional)</span></Label>
        <Input id="contact-subject" name="subject" maxLength={150} value={values.subject} onChange={set("subject")} disabled={sending} className="h-11" />
      </div>
      <div className="space-y-2">
        <Label htmlFor="contact-message">Message</Label>
        <Textarea id="contact-message" name="message" required minLength={10} maxLength={5000} rows={7} value={values.message} onChange={set("message")} disabled={sending} placeholder="How can I help?" />
      </div>
      {/* Honeypot: hidden from people and screen readers; bots fill it in. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="contact-website">Leave this field empty</label>
        <input id="contact-website" name="website" tabIndex={-1} autoComplete="off" value={values.website} onChange={set("website")} />
      </div>

      <div aria-live="polite">
        {status.state === "error" && (
          <p role="alert" className="rounded-xl bg-destructive/10 px-4 py-3 text-sm text-destructive">
            {status.message} You can also write directly to{" "}
            <a href={mailto} className="font-semibold underline">{CONTACT_EMAIL}</a>.
          </p>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <Button type="submit" disabled={sending} className="h-11 rounded-full px-7 text-base hover:bg-brand hover:text-brand-foreground">
          {sending ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" />Sending…</> : <>Send message <Send className="ml-2 h-4 w-4" /></>}
        </Button>
        <p className="text-sm text-muted-foreground">Your details are only used to reply to you.</p>
      </div>
    </form>
  );
}
