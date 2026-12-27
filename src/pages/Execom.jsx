import { useEffect, useState } from 'react';
import { api } from '../services/api';
import { useApi } from '../hooks/useApi';
import { Loading, ErrorState } from '../components/ContentState';
import ThemedLogo from '../components/ThemedLogo';
import StaggerReveal from '../components/StaggerReveal';

function TermContent({ term }) {
  const termData = useApi(() => api.execomTerm(term));
  if (termData.loading) return <Loading />;
  if (termData.error) return <ErrorState error={termData.error} />;
  return (
    (termData.data?.groups || []).map((group) => (
      <div className="execom-group" key={group.name}>
        <h2 className="group-heading">{group.logo && <ThemedLogo source={group.logo} alt="" className="group-logo" />}<span>{group.name}</span></h2>
        <StaggerReveal className="grid-4 execom-members" scrollMotion>
          {group.members.map((member) => (
            <article className="card" key={`${group.name}-${member.name}`}>
              <div className="card-media execom-thumbnail">{member.photo ? <img src={member.photo} alt={member.name} /> : <span>NO PHOTO</span>}</div>
              <div className="card-body">
                <div className="card-meta"><span>{member.role}</span></div>
                <h3 className="card-title">{member.name}</h3>
                <div className="card-links">
                  {member.email && <a href={`mailto:${member.email}`}>Email</a>}
                  {member.linkedin && <a href={member.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>}
                </div>
              </div>
            </article>
          ))}
        </StaggerReveal>
      </div>
    ))
  );
}

export default function Execom() {
  const index = useApi(api.execomIndex);
  const [term, setTerm] = useState(null);

  useEffect(() => {
    if (index.data?.current) setTerm(index.data.current);
  }, [index.data]);

  return (
    <section>
      <div className="container">
        <StaggerReveal className="section-heading-reveal"><div className="section-head"><h1>Executive Committee</h1></div></StaggerReveal>
        {index.loading ? <Loading /> : index.error ? <ErrorState error={index.error} /> : (
          <>
            <div className="filters">
              <label>Term
                <select value={term || ''} onChange={(event) => setTerm(event.target.value)}>
                  {index.data?.terms?.map((item) => <option value={item.id} key={item.id}>{item.label}{item.id === index.data.current ? ' (Current)' : ''}</option>)}
                </select>
              </label>
            </div>
            {term && <TermContent key={term} term={term} />}
          </>
        )}
      </div>
    </section>
  );
}
