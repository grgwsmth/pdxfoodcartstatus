import React from "react";
import styled from "styled-components";

const StyledButtonGroup = styled.div`
	display: flex;
	gap: var(--button-group-spacing);
`;

function ButtonGroup({ children, className = "", ...props }) {
	return (
		<StyledButtonGroup className={className.trim() || undefined} {...props}>
			{children}
		</StyledButtonGroup>
	);
}

export default ButtonGroup;
