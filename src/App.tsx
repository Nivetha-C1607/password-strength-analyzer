import { useMemo, useState } from 'react';
import { ShieldCheck } from 'lucide-react';
import { analyze } from './lib/analyze';
import { generateStrongPassword } from './lib/generator';
import { PasswordInput } from './components/PasswordInput';
import { StrengthMeter } from './components/StrengthMeter';
import { CriteriaList } from './components/CriteriaList';
import { FeedbackPanel } from './components/FeedbackPanel';
import { PrivacyNote } from './components/PrivacyNote';

export default function App() {
  const [password, setPassword] = useState('');
  const analysis = useMemo(() => analyze(password), [password]);
  const hasInput = password.length > 0;

  const regenerate = () => {
    setPassword(generateStrongPassword());
  };

  return (
    <div className="page">
      <div className="backdrop" aria-hidden="true" />
      <main className="container">
        <header className="header">
          <div className="logo-badge">
            <ShieldCheck size={22} />
          </div>
          <h1 className="title">Password Strength Analyzer</h1>
          <p className="subtitle">
            Check how resistant your password is — instantly, privately, and entirely on your device.
          </p>
        </header>

        <PasswordInput value={password} onChange={setPassword} onRegenerate={regenerate} />

        <StrengthMeter analysis={analysis} hasInput={hasInput} />

        <div className="columns">
          <CriteriaList analysis={analysis} />
          <FeedbackPanel analysis={analysis} hasInput={hasInput} />
        </div>

        <PrivacyNote />

        <footer className="footer">Built for privacy. No accounts, no storage, no tracking.</footer>
      </main>
    </div>
  );
}
