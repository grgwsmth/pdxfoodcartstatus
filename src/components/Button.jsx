import React from "react";
import styled from "styled-components";

const StyledButton = styled.button`
	padding: var(--button-padding-vertical) var(--button-padding-horizontal);
	border-radius: var(--button-border-radius);
	border: var(--button-border);
	background-color: var(--button-background-color);
	color: var(--button-color);
	font-size: var(--button-font-size);
	line-height: var(--button-line-height);
	font-weight: var(--button-font-weight);
	cursor: pointer;

	&:hover {
		background-color: var(--button-background-color-hovered);
	}
	&:focus {
		background-color: var(--button-background-color-focused);
	}
	&:focus-visible {
		background-color: var(--button-background-color-focused);
	}
	&:focus-within {
		background-color: var(--button-background-color-focused);
	}
	&:active {
		background-color: var(--button-background-color-pressed);
	}
	&:disabled {
		background-color: var(--button-background-color-disabled);
	}
`;

function Button({ children, type = "button", className = "", ...props }) {
	return (
		<StyledButton className={className.trim() || undefined} type={type} {...props}>
			{children}
		</StyledButton>
	);
}

export default Button;
