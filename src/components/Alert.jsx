import React from "react";
import IconInfo from "./IconInfo";
import IconSuccess from "./IconSuccess";
import IconWarning from "./IconWarning";

function Alert({ variant, title, message }) {
	const variantClass =
		variant === "info"
			? "alert-info"
			: variant === "success"
				? "alert-success"
				: variant === "warning"
					? "alert-warning"
					: "alert-info";
	const iconVersion =
		variant === "info" ? (
			<IconInfo className="alert-icon" />
		) : variant === "success" ? (
			<IconSuccess className="alert-icon" />
		) : variant === "warning" ? (
			<IconWarning className="alert-icon" />
		) : (
			<IconInfo className="alert-icon" />
		);
	return (
		<div className={`alert ${variantClass} flex items-center`}>
			<div className="mr2">{iconVersion}</div>
			<div>
				<h4 className="mb1 f5 fw6 lh-solid">{title}</h4>
				<p className="mb0 f6 fw5 lh-copy">{message}</p>
			</div>
		</div>
	);
}

export default Alert;
