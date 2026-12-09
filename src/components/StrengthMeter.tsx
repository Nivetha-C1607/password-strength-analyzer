import { LEVEL_META } from '../lib/levels';
import type { Analysis } from '../lib/types';

interface Props {
  analysis: Analysis;
  hasInput: boolean;
}

const SEGMENTS = 4;

export function StrengthMeter({ analysis, hasInput }: Props) {
  const meta = LEVEL_META[analysis.level];
  const filled = hasInput ? meta.rank + 1 : 0;
  const pct = hasInput ? Math.round(((analysis.score + 1) / (analysis.maxScore + 1)) * 100) : 0;

  return (
    <section className="card strength-card" aria-live="polite">
      <div className="strength-header">
        <div>
          <h2 className="card-title">Strength</h2>
          <p className="strength-estimate">{hasInput ? `Cracking time estimate: ${analysis.crackTime}` : 'Waiting for input…'}</p>
        </div>
        <span className={`strength-badge level-${analysis.level}`} style={hasInput ? { color: meta.color, borderColor: meta.glow } : undefined}>
          {hasInput ? meta.label : '—'}
        </span>
      </div>

      <div className="meter" role="img" aria-label={`Password strength: ${hasInput ? meta.label : 'none'}`}>
        <div className="meter-track">
          <div className="meter-fill" style={{ width: `${pct}%`, background: meta.color, boxShadow: `0 0 18px ${meta.glow}` }} />
        </div>
        <div className="meter-segments">
          {Array.from({ length: SEGMENTS }, (_, i) => (
            <span key={i} className={`meter-segment ${i < filled ? 'filled' : ''}`} style={i < filled ? { background: meta.color } : undefined} />
          ))}
        </div>
      </div>

      <div className="entropy-row">
        <div className="entropy-item">
          <span className="entropy-value">{analysis.length}</span>
          <span className="entropy-label">characters</span>
        </div>
        <div className="entropy-item">
          <span className="entropy-value">{hasInput ? analysis.entropyBits : 0}</span>
          <span className="entropy-label">bits of entropy</span>
        </div>
        <div className="entropy-item">
          <span className="entropy-value">{analysis.issues.length}</span>
          <span className="entropy-label">pattern warnings</span>
        </div>
      </div>
    </section>
  );
}
