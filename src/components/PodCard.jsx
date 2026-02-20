import React from "react";
import Tag from "./Tag";
import Button from "./Button";

function PodCard({ podname, status, image, alt, description }) {
	return (
		<div className="podcard">
			<div className="flex justify-between items-end pb3 mb3 bb b--moon-gray">
				<h2 className="mr4 mb0 f3 fw6 lh-title">{podname}</h2>
				<Tag status={status} />
			</div>
			<div className="mb3 pa3 ba br2 dark-red bg-washed-yellow">
				<h4 className="mb1 f4 fw6 lh-solid">Closing soon!</h4>
				<p className="f5 lh-copy">
					Please be aware, Name is closing soon. According to their posted hours, this food
					cart is closing at: 00:00 PM
				</p>
			</div>
			<img className="w-100" src={image} alt={alt} />
			<p className="f5 lh-copy mt2 mb3">{description}</p>
			<Button>Menu & More info</Button>
		</div>
	);
}

export default PodCard;
