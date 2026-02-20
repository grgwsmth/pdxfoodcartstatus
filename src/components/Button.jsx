import React from "react";

function Button({ type = "button", children }) {
	return (
		<button
			type={type}
			className="button ph4 pv3 bn br-pill f5 lh-solid b pointer white bg-dark-blue nowrap"
		>
			{children}
		</button>
	);
}

export default Button;
