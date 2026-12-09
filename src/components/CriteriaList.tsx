import { Check, X } from 'lucide-react';
import type { Analysis } from '../lib/types';

interface Props {
  analysis: Analysis;
}

export function CriteriaList({ analysis }: Props) {
  return (
    <section className="card">
      <h2 className="card-title">Checklist</h2>
      <ul className="criteria-list">
        {analysis.criteria.map((criterion) => (
          <li key={criterion.id} className={`criterion ${criterion.met ? 'met' : ''}`}>
            <span className="criterion-icon">{criterion.met ? <Check size={15} /> : <X size={15} />}</span>
            <span>{criterion.label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
