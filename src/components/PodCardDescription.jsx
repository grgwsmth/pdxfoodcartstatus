import React from "react";
import styled from "styled-components";

const StyledPodCardDescription = styled.p``;

function PodCardDescription({ children, className = "", ...props }) {
	return (
		<StyledPodCardDescription className={`f4 fw1 lh-copy ${className}`.trim()} {...props}>
			{children}
		</StyledPodCardDescription>
	);
}

export default PodCardDescription;
