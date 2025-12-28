import React from "react";
import "../styles/PodCard.scss";

function PodCardImage({ src, alt = "", className = "", ...props }) {
	return <img className={`podcard__image ${className}`.trim()} src={src} alt={alt} {...props} />;
}

export default PodCardImage;
