import { api } from '../services/api';
import { useApi } from '../hooks/useApi';
import { Loading, ErrorState } from '../components/ContentState';
import StaggerReveal from '../components/StaggerReveal';

export default function Resources() {
  const { data, loading, error } = useApi(api.resources);
  return (
    <section>
      <div className="container">
        <div className="section-head"><h1>Resources</h1></div>
        {loading ? <Loading /> : error ? <ErrorState error={error} /> : (
          <>
            <h2>Weekly Magazines</h2>
            <StaggerReveal className="grid-3">
              {(data?.magazines || []).map((magazine) => (
                <article className="card" key={magazine.title}>
                  <div className="card-media">{magazine.cover ? <img src={magazine.cover} alt={magazine.title} /> : <span>NO COVER</span>}</div>
                  <div className="card-body"><div className="card-meta"><span>{magazine.date}</span></div><h3 className="card-title">{magazine.title}</h3><p className="card-desc">{magazine.summary}</p><div className="card-links"><a href={magazine.url} target="_blank" rel="noreferrer">View magazine ↗</a></div></div>
                </article>
              ))}
            </StaggerReveal>
            <h2 className="resources-heading">Our Speakers</h2>
            <StaggerReveal className="grid-3">
              {(data?.speakers || []).map((speaker) => (
                <article className="card" key={speaker.name}>
                  <div className="card-media square">{speaker.photo ? <img src={speaker.photo} alt={speaker.name} /> : <span>NO PHOTO</span>}</div>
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
