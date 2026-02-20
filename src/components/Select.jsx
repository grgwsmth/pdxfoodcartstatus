import React from "react";

function Select({ label, options = [], id, name, className = "", ...props }) {
	return (
		<div className={`select__container ${className}`.trim()}>
			<label className="select__label f5 fw2 lh-solid" htmlFor={id}>
				{label}
			</label>
			<select className="select__dropdown" id={id} name={name} {...props}>
				{options.map((option, index) => (
					<option key={index} value={option.value}>
						{option.label}
					</option>
				))}
			</select>
		</div>
	);
}

export default Select;
