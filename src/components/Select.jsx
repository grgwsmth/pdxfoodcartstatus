import React from "react";

function Select({ label, options = [], id, name, onSelect, ...props }) {
	return (
		<div className="select-container">
			<label className="db mb2 f5 fw6 lh-solid" htmlFor={id}>
				{label}
			</label>
			<select
				className="bd pa2"
				id={id}
				name={name}
				{...props}
				onChange={onSelect}
			>
				{options.map((option, index) => (
					<option key={index} value={option.value} disabled={option.disabled}>
						{option.label}
					</option>
				))}
			</select>
		</div>
	);
}

export default Select;
