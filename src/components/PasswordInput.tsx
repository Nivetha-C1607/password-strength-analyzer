import { Eye, EyeOff, Copy, Check, RefreshCw, ShieldCheck } from 'lucide-react';
import { useEffect, useState } from 'react';

interface Props {
  value: string;
  onChange: (next: string) => void;
  onRegenerate: () => void;
}

export function PasswordInput({ value, onChange, onRegenerate }: Props) {
  const [visible, setVisible] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 1800);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const copy = async () => {
    if (!value) return;
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="input-card">
      <label className="input-label" htmlFor="password-field">
        Your password
      </label>
      <div className="input-row">
        <input
          id="password-field"
          type={visible ? 'text' : 'password'}
          className="password-field"
          placeholder="Type or paste a password…"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
          spellCheck={false}
        />
        <button
          type="button"
          className="icon-button"
          onClick={() => setVisible((v) => !v)}
          aria-label={visible ? 'Hide password' : 'Show password'}
          title={visible ? 'Hide password' : 'Show password'}
        >
          {visible ? <EyeOff size={18} /> : <Eye size={18} />}
        </button>
        <button
          type="button"
          className="icon-button"
          onClick={copy}
          aria-label="Copy password"
          title="Copy password"
          disabled={!value}
        >
          {copied ? <Check size={18} className="copy-check" /> : <Copy size={18} />}
        </button>
        <button type="button" className="icon-button" onClick={onRegenerate} aria-label="Generate a strong password" title="Generate a strong password">
          <RefreshCw size={18} />
        </button>
      </div>
      <div className="input-hint">
        <ShieldCheck size={14} />
        <span>Analysis never leaves this page — nothing is sent or saved.</span>
      </div>
    </div>
  );
}
