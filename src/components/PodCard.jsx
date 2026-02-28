import React from "react";
import Tag from "./Tag";
import IconCart from "./IconCart";
// import Alert from "./Alert";
import Button from "./Button";

function PodCard({ podname, status, image, alt, description }) {
	return (
		<div className="podcard">
			<div className="flex justify-between items-center pb3 mb3 bb b--moon-gray">
				<div className="flex items-center">
					<div className="title-icon mr2 mt2">
						<IconCart />
					</div>
					<h3 className="mr4 mv0 f3 fw6 lh-title">{podname}</h3>
				</div>
				<Tag status={status} />
			</div>
			{/*
			<Alert
				variant="warning"
				title="Closing soon!"
				message="Please note! NAME is closing at TIME."
			/>
			<Alert
				variant="info"
				title="Don't miss this!"
				message="Something really important is happening."
			/>
			<Alert variant="success" title="Hooray!" message="You did it, and now it's done!" />
			*/}
			<img className="w-100" src={image} alt={alt} />
			<p className="f5 lh-copy mt2 mb3">{description}</p>
			<Button>Menu & More info</Button>
		</div>
	);
}

export default PodCard;
