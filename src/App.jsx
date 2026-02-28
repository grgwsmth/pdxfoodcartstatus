import React, { useState } from "react";
import Header from "./components/Header";
import Filters from "./components/Filters";
import Card from "./components/Card";
import PodHeader from "./components/PodHeader";
import PodCard from "./components/PodCard";
import Footer from "./components/Footer";

function App() {
	const [podTitle, setPodTitle] = useState("");
	const [showFilters, setShowFilters] = useState(false);

	return (
		<div className="container">
			<Header />
			<Filters
				onPodSelect={setPodTitle}
				showFilters={showFilters}
				onShowFiltersChange={setShowFilters}
			/>
			{showFilters && <PodHeader podTitle={podTitle} />}
			<main>
				<Card>
					<PodCard
						podname="Frank's Really Good Sandwiches"
						status="open"
						image="/src/img/sample-cart.jpg"
						alt="Sample food cart"
						description="Food cart description. Add a max character limit. Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
					></PodCard>
				</Card>
			</main>
			<Footer />
		</div>
	);
}

export default App;
