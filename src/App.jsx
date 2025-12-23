import React from "react";
import "./styles/App.scss";
import Button from "./components/Button";
import ButtonGroup from "./components/ButtonGroup";
import PodStatus from "./components/PodStatus";

function App() {
	return (
		<div className="app">
			<header className="app-header">
				<h1>PDX Carts</h1>
				<p>React development environment ready!</p>
			</header>
			<div style={{ padding: "2rem" }}>
				<Button>Button label</Button>
				<p>&nbsp;</p>
				<ButtonGroup>
					<Button>Button label</Button>
					<Button>Button label</Button>
					<Button>Button label</Button>
				</ButtonGroup>
				<p>&nbsp;</p>
				<PodStatus status="open">Open Now</PodStatus>
				<PodStatus status="closed">Closed Now</PodStatus>
			</div>
		</div>
	);
}

export default App;
