import { KeyRound, Lock, ShieldCheck } from 'lucide-react';

export function PrivacyNote() {
  return (
    <section className="privacy-note">
      <div className="privacy-icons">
        <Lock size={14} />
        <ShieldCheck size={14} />
        <KeyRound size={14} />
      </div>
      <p>
        Everything you type is analyzed locally in your browser. Your password is never sent to a server, stored, or
        logged — reload the page and it is gone.
      </p>
    </section>
  );
}
