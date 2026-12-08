import { Plus } from 'lucide-react';
import { FAQS } from '@/data/site';

export default function FAQ() {
  return (
    <div className="faq-list">
      {FAQS.map((f, i) => (
        <details key={f.q} className="faq-item" open={i === 0}>
          <summary>
            {f.q}
            <Plus size={18} className="faq-icon" aria-hidden="true" />
          </summary>
          <p>{f.a}</p>
        </details>
      ))}
    </div>
  );
}
