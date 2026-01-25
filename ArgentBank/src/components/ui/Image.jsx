export function Image({ alt, source, loading = "lazy" }) {
	if (!alt) {
		console.warn("Attribut alt non défini");
	}
	return <img alt={alt} loading={loading} src={source} />;
}
