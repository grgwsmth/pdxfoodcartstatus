import React from "react";
import styled from "styled-components";

const StyledPodCardImage = styled.img`
	margin-bottom: 1rem;
`;

function PodCardImage({ src, alt = "", className = "", ...props }) {
	return (
		<StyledPodCardImage className={className.trim() || undefined} src={src} alt={alt} {...props} />
	);
}

export default PodCardImage;
