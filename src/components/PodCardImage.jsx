import React from "react";

function PodCardImage({ src, alt = "", className = "", ...props }) {
	return (
		<img
			className={`db w-100 mb3 ${className}`.trim()}
			src={src}
			alt={alt}
			{...props}
		/>
	);
}

export default PodCardImage;
