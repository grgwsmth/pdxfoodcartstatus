import React from "react";
import styled from "styled-components";

const StyledCard = styled.div`
	background-color: white;
	box-shadow: 0 1px 8px 0 rgba(0, 0, 0, 0.1);
	border-radius: 8px;
	padding: 1rem;
	margin-bottom: 1.5rem;
`;

const StyledTitleContainer = styled.div`
	display: flex;
	margin-bottom: 1rem;
	flex-direction: column;

	@media (min-width: 650px) {
		flex-direction: row;
		justify-content: space-between;
		align-items: center;
	}
`;

const StyledTitleButton = styled.div`
	margin-left: 0;
	margin-top: 0.5rem;
	text-align: left;

	@media (min-width: 650px) {
		margin-left: 1rem;
		margin-top: 0;
		text-align: right;
	}
`;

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
	const TitleTag =
		titleTag.toLowerCase() === "h2" ? "h2" : titleTag.toLowerCase() === "h3" ? "h3" : "h1";

	return (
		<StyledCard className={className.trim() || undefined} {...props}>
			{(title || titleButton) && (
				<StyledTitleContainer>
					{title && (
						<TitleTag className={titleClassName.trim() || undefined}>{title}</TitleTag>
					)}
					{titleButton && <StyledTitleButton>{titleButton}</StyledTitleButton>}
				</StyledTitleContainer>
			)}
			{description && <p className={descriptionClassName.trim() || undefined}>{description}</p>}
			{children}
		</StyledCard>
	);
}

export default Card;
