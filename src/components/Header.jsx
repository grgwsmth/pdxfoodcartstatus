import React from "react";
import Card from "./Card";
import Button from "./Button";

function Header() {
	return (
		<header>
			<Card>
				<div className="flex justify-between">
					<div>
						<h1 className="f2 fw6 mb1">PDX Food Cart Status</h1>
						<p className="mb0 f5 fw6 lh-copy measure">
							Find food carts in Portland, get menus & info, and see if they're currently
							open!
						</p>
					</div>
					<div className="ml3">
						<Button>Cart owner login</Button>
					</div>
				</div>
			</Card>
		</header>
	);
}

export default Header;
