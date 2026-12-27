import { useMemo, useState } from 'react';
import { api } from '../services/api';
import { useApi } from '../hooks/useApi';
import { Loading, ErrorState } from '../components/ContentState';
import StaggerReveal from '../components/StaggerReveal';

export default function Achievements() {
  const { data, loading, error } = useApi(api.achievements);
  const [term, setTerm] = useState('ALL');
  const terms = useMemo(() => [...new Set((data || []).map((item) => item.term).filter(Boolean))], [data]);
  const filtered = (data || []).filter((item) => term === 'ALL' || item.term === term);
  return (
    <section>
      <div className="container">
        <StaggerReveal className="section-heading-reveal"><div className="section-head"><h1>Achievements</h1></div></StaggerReveal>
        <div className="filters">
          <label>Term
            <select value={term} onChange={(event) => setTerm(event.target.value)}>
              <option value="ALL">All Terms</option>
              {terms.map((item) => <option key={item}>{item}</option>)}
            </select>
          </label>
        </div>
        {loading ? <Loading /> : error ? <ErrorState error={error} /> : (
          <StaggerReveal className="grid-3" scrollMotion>
            {filtered.map((item) => (
              <article className="card" key={`${item.title}-${item.term}`}>
                {item.image ? <div className="card-media"><img src={item.image} alt={item.title} /></div> : <div className="card-media">NO PHOTO</div>}
                <div className="card-body">
                  <div className="card-meta"><span>{item.category}</span><span>{item.date}</span></div>
                  <h3 className="card-title">{item.title}</h3>
                  <p className="card-desc">{item.description}</p>
                </div>
              </article>
            ))}
          </StaggerReveal>
        )}
      </div>
    </section>
  );
}
