import { useParams, Link } from 'react-router-dom';
import { api } from '../services/api';
import { useApi } from '../hooks/useApi';
import { Loading, ErrorState } from '../components/ContentState';
import ThemedLogo from '../components/ThemedLogo';

export default function Chapter() {
  const { id } = useParams();
  const { data, loading, error } = useApi(api.chapters);
  const chapter = data?.find((item) => item.id.toLowerCase() === id.toLowerCase());
  if (loading) return <section><div className="container"><Loading /></div></section>;
  if (error) return <section><div className="container"><ErrorState error={error} /></div></section>;
  if (!chapter) return <section><div className="container"><p>Chapter not found.</p></div></section>;
  return (
    <section className="chapter-detail">
      <div className="container">
        <Link className="mono back-link" to="/">← Home</Link>
        <div className="chapter-detail-head">
          {chapter.logo && <ThemedLogo source={chapter.logo} alt="" />}
          <div><span className="mono">{chapter.id}</span><h1>{chapter.name}</h1></div>
        </div>
        <p>{chapter.description}</p>
      </div>
    </section>
  );
}
