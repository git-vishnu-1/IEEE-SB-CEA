export function Loading() {
  return <p className="mono loading">Loading…</p>;
}

export function ErrorState({ error }) {
  return <p className="mono error-state" role="alert">Unable to load content: {error?.message || 'Unknown error'}</p>;
}
