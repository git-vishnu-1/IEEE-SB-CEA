import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { api } from '../services/api';
import { useApi } from '../hooks/useApi';
import { Loading, ErrorState } from '../components/ContentState';
import StaggerReveal from '../components/StaggerReveal';

export default function Events() {
  const { data, loading, error } = useApi(api.events);
  const [searchParams, setSearchParams] = useSearchParams();
  const [term, setTerm] = useState('ALL');
  const society = (searchParams.get('society') || 'ALL').toUpperCase();
  const societies = ['PES', 'CS', 'RAS', 'WIE', 'SIGHT', 'IAS-IES', 'EdSoc', 'Sensors'];
  const terms = useMemo(() => [...new Set((data || []).map((event) => event.term).filter(Boolean))], [data]);
  const filtered = (data || []).filter((event) =>
    (term === 'ALL' || event.term === term) && (society === 'ALL' || (event.society || '').toUpperCase() === society),
  );

  const updateSociety = (value) => {
    if (value === 'ALL') setSearchParams({});
    else setSearchParams({ society: value });
  };

  return (
    <section>
      <div className="container">
        <StaggerReveal className="section-heading-reveal"><div className="section-head"><h1>Events</h1></div></StaggerReveal>
        <div className="filters">
          <label>Term
            <select value={term} onChange={(event) => setTerm(event.target.value)}>
              <option value="ALL">All Terms</option>
              {terms.map((item) => <option key={item}>{item}</option>)}
            </select>
          </label>
          <label>Chapter
            <select value={society} onChange={(event) => updateSociety(event.target.value)}>
              <option value="ALL">All Chapters</option>
              {societies.map((item) => <option key={item}>{item}</option>)}
            </select>
          </label>
        </div>
        {loading ? <Loading /> : error ? <ErrorState error={error} /> : (
          <StaggerReveal className="grid-3" scrollMotion>
            {filtered.map((event) => (
              <Link to={`/events/${event.id}`} className="card event-card-link" key={event.id}>
                <div className="card-media event-card-media">{event.image ? <img src={event.image} alt={event.title} /> : <span>NO IMAGE</span>}</div>
                <div className="card-body">
                  <div className="card-meta"><span>{event.society || 'IEEE SB'}</span><span>{event.date}</span></div>
                  <h3 className="card-title">{event.title}</h3>
                  <p className="card-desc">{event.summary}</p>
                  <div className="card-links"><span>Read details →</span></div>
                </div>
              </Link>
            ))}
            {filtered.length === 0 && <p className="mono no-results">No events listed for this selection yet.</p>}
          </StaggerReveal>
        )}
      </div>
    </section>
  );
}
