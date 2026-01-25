export const FeatureItem = ({ source, title, children }) => {
	return (
		<div className="feature-item">
			<img src={source} alt={title} className="feature-icon" />
			<h3 className="feature-item-title">{title}</h3>
			<p className="feature-item-description">{children}</p>
		</div>
	);
};