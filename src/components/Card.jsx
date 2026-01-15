import React from "react";
import "../styles/Card.scss";

function Card({
	title,
	titleTag = "h1",
	titleClassName = "",
	titleButton,
	description,
	descriptionClassName = "",
	children,
	className = "",
	...props
}) {
	// Determine which heading tag to use
	const TitleTag =
		titleTag.toLowerCase() === "h2" ? "h2" : titleTag.toLowerCase() === "h3" ? "h3" : "h1";

	return (
		<div className={`card ${className}`.trim()} {...props}>
			{(title || titleButton) && (
				<div className="card__title-container">
					{title && (
						<TitleTag className={titleClassName.trim() || undefined}>{title}</TitleTag>
					)}
					{titleButton && <div className="card__title-button">{titleButton}</div>}
				</div>
			)}
			{description && <p className={descriptionClassName.trim() || undefined}>{description}</p>}
			{children}
		</div>
	);
}

export default Card;
