import { AlertTriangle, Lightbulb, Sparkles } from 'lucide-react';
import type { Analysis } from '../lib/types';

interface Props {
  analysis: Analysis;
  hasInput: boolean;
}

export function FeedbackPanel({ analysis, hasInput }: Props) {
  if (!hasInput) {
    return (
      <section className="card">
        <h2 className="card-title">
          <Sparkles size={16} /> Tips
        </h2>
        <ul className="feedback-list">
          <li>Longer is stronger: every extra character multiplies the work an attacker must do.</li>
          <li>Mix four character types: uppercase, lowercase, numbers and symbols.</li>
          <li>Avoid keyboard walks like "qwerty" and repeated blocks like "abcabc".</li>
          <li>Use a unique password for every account — a password manager helps.</li>
        </ul>
      </section>
    );
  }

  return (
    <section className="card">
      {analysis.issues.length > 0 && (
        <div className="feedback-block">
          <h2 className="card-title warning">
            <AlertTriangle size={16} /> Detected patterns
          </h2>
          <ul className="feedback-list warning-list">
            {analysis.issues.map((issue) => (
              <li key={issue.id}>{issue.label}</li>
            ))}
          </ul>
        </div>
      )}

      <div className={analysis.issues.length > 0 ? 'feedback-block spaced' : ''}>
        <h2 className="card-title">
          <Lightbulb size={16} /> How to improve it
        </h2>
        <ul className="feedback-list">
          {analysis.suggestions.map((suggestion) => (
            <li key={suggestion.id}>{suggestion.text}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
