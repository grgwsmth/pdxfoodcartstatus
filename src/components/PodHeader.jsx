import React from "react";
import Card from "./Card";
import Button from "./Button";
import IconMap from "./IconMap";

function PodHeader({ podTitle }) {
	return (
		<Card>
			<div className="mb3 flex items-center">
				<div className="title-icon mr2">
					<IconMap />
				</div>
				<h2 className="mv0 f3 fw6 lh-title">{podTitle}</h2>
			</div>
			{/*
			<p className="f5 fw5">
				Carts in your chosen pod are shown below. If you don't see a cart listed here, and you
				know it's in your chosen pod, it just means they haven't added themselves to this site.
			</p>
			*/}
			<Button>Get directions</Button>
		</Card>
	);
}
export default PodHeader;

/*
<div className="flex items-center">
	<div className="title-icon mr2 mt2">
		<IconMap />
	</div>
	<h2 className="mb2 f3 fw6 lh-title">{podTitle}</h2>
</div>
*/
