import { useParams, Link } from 'react-router-dom';
import { api } from '../services/api';
import { useApi } from '../hooks/useApi';
import { Loading, ErrorState } from '../components/ContentState';

export default function EventDetail() {
  const { id } = useParams();
  const { data, loading, error } = useApi(() => api.event(id));
  if (loading) return <section><div className="container"><Loading /></div></section>;
  if (error) return <section><div className="container"><ErrorState error={error} /></div></section>;
  if (!data) return <section><div className="container"><p>Event not found.</p></div></section>;
  return (
    <article className="section-detail">
      <div className="container">
        <Link className="mono back-link" to="/events">← All events</Link>
        <h1>{data.title}</h1>
        <div className="detail-meta mono"><span>{data.date}</span><span>{data.society}</span><span>{data.venue}</span></div>
        {data.image && <img className="detail-cover event-detail-cover" src={data.image} alt={data.title} />}
        <p className="detail-summary">{data.summary}</p>
        {(data.description || []).map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        {data.gallery?.length > 0 && <div className="gallery">{data.gallery.map((image) => <img src={image} alt="" key={image} />)}</div>}
      </div>
    </article>
  );
}
