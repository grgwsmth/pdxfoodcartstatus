import React from "react";
import Header from "./components/Header";
import Card from "./components/Card";
import PodCard from "./components/PodCard";

function App() {
	return (
		<div className="container">
			<Header />
			<main>
				<Card>
					<PodCard
						podname="Frank's Delicious Fancy Really Cool Sandwiches"
						status="open"
						image="/src/img/sample-cart.jpg"
						alt="Sample food cart"
						description="Food cart description. Add a max character limit. Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
					></PodCard>
				</Card>
			</main>
			<footer>footer</footer>
		</div>
	);
}

export default App;
