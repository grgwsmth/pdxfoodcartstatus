import React from "react";
import styled from "styled-components";

const StyledContainer = styled.div`
	display: block;
`;

const StyledLabel = styled.label`
	display: block;
	margin-bottom: 0.5rem;
`;

const StyledDropdown = styled.select`
	display: block;
	padding: 0.25rem;
	min-width: 200px;
`;

function Select({ label, options = [], id, name, className = "", ...props }) {
	return (
		<StyledContainer className={className.trim() || undefined}>
			<StyledLabel className="f5 fw2 lh-solid" htmlFor={id}>
				{label}
			</StyledLabel>
			<StyledDropdown id={id} name={name} {...props}>
				{options.map((option, index) => (
					<option key={index} value={option.value}>
						{option.label}
					</option>
				))}
			</StyledDropdown>
		</StyledContainer>
	);
}

export default Select;
