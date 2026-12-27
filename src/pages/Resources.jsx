import { api } from '../services/api';
import { useApi } from '../hooks/useApi';
import { Loading, ErrorState } from '../components/ContentState';
import StaggerReveal from '../components/StaggerReveal';

export default function Resources() {
  const { data, loading, error } = useApi(api.resources);
  return (
    <section>
      <div className="container">
        <StaggerReveal className="section-heading-reveal"><div className="section-head"><h1>Resources</h1></div></StaggerReveal>
        {loading ? <Loading /> : error ? <ErrorState error={error} /> : (
          <>
            <StaggerReveal className="section-heading-reveal resources-section-heading"><h2>Weekly Magazines</h2></StaggerReveal>
            <StaggerReveal className="grid-3 resources-grid resources-magazines" scrollMotion>
              {(data?.magazines || []).map((magazine) => (
                <article className="card resource-card magazine-card" key={magazine.title}>
                  <div className="card-media resources-card-media">{magazine.cover ? <img src={magazine.cover} alt={magazine.title} /> : <span>NO COVER</span>}</div>
                  <div className="card-body"><div className="card-meta"><span>{magazine.date}</span></div><h3 className="card-title">{magazine.title}</h3><p className="card-desc">{magazine.summary}</p><div className="card-links"><a href={magazine.url} target="_blank" rel="noreferrer">View magazine ↗</a></div></div>
                </article>
              ))}
            </StaggerReveal>
            <StaggerReveal className="section-heading-reveal resources-section-heading resources-heading"><h2>Our Speakers</h2></StaggerReveal>
            <StaggerReveal className="grid-3 resources-grid resources-speakers" scrollMotion>
              {(data?.speakers || []).map((speaker) => (
                <article className="card resource-card speaker-card" key={speaker.name}>
                  <div className="card-media square resources-card-media">{speaker.photo ? <img src={speaker.photo} alt={speaker.name} /> : <span>NO PHOTO</span>}</div>
                  <div className="card-body"><h3 className="card-title">{speaker.name}</h3><p className="card-desc">{speaker.role}</p><div className="card-meta"><span>{speaker.topic}</span><span>{speaker.date}</span></div></div>
                </article>
              ))}
            </StaggerReveal>
          </>
        )}
      </div>
    </section>
  );
}
