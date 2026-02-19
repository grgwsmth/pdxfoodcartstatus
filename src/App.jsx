import React from "react";
import styled from "styled-components";
import Button from "./components/Button";
import ButtonGroup from "./components/ButtonGroup";
import PodStatus from "./components/PodStatus";
import PodCard from "./components/PodCard";
import Select from "./components/Select";
import Card from "./components/Card";

const StyledApp = styled.div`
	padding: 1rem;
	width: 100%;
	max-width: 800px;
	min-width: 375px;
	margin: 0 auto;
	text-align: left;
	min-height: 100vh;
	background-color: #f6f6f6;
`;

const StyledSelectNumber = styled.div`
	display: flex;
	gap: 0.75rem;
	align-items: center;
	margin-bottom: 1.5rem;

	svg {
		margin-top: 0.5rem;
	}
`;

function App() {
	return (
		<StyledApp>
			<header>
				<Card
					title="PDX Food Cart Pod Status"
					titleTag="h1"
					titleClassName="f1 fw3 lh-title"
					titleButton={<Button>Cart owner login</Button>}
					description="Introduction Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
					descriptionClassName="f4 fw1 lh-copy"
				>
					<StyledSelectNumber>
						<svg
							width="38"
							height="38"
							viewBox="0 0 38 38"
							fill="none"
							xmlns="http://www.w3.org/2000/svg"
						>
							<circle cx="19" cy="19" r="19" fill="black" />
							<path
								d="M21.3354 12.0099V25.8281H18.4138V14.783H18.3329L15.1685 16.7667V14.1758L18.5893 12.0099H21.3354Z"
								fill="white"
							/>
						</svg>
						<Select
							label="Choose a food cart pod:"
							id="pod-select"
							name="pod"
							options={[
								{ value: "Location Name", label: "Location Name" },
								{ value: "Location Name", label: "Location Name" },
								{ value: "Location Name", label: "Location Name" },
								{ value: "Location Name", label: "Location Name" },
							]}
						/>
					</StyledSelectNumber>
					<StyledSelectNumber>
						<svg
							width="38"
							height="38"
							viewBox="0 0 38 38"
							fill="none"
							xmlns="http://www.w3.org/2000/svg"
						>
							<circle cx="19" cy="19" r="19" fill="black" />
							<path
								d="M13.9877 25.8281V23.723L18.9064 19.1687C19.3247 18.7638 19.6756 18.3995 19.959 18.0756C20.2468 17.7518 20.465 17.4347 20.6134 17.1243C20.7619 16.8094 20.8361 16.4698 20.8361 16.1055C20.8361 15.7006 20.7439 15.352 20.5595 15.0597C20.375 14.7628 20.1231 14.5356 19.8038 14.3782C19.4844 14.2163 19.1223 14.1353 18.7175 14.1353C18.2947 14.1353 17.9258 14.2208 17.611 14.3917C17.2961 14.5626 17.0532 14.8078 16.8823 15.1271C16.7113 15.4465 16.6259 15.8266 16.6259 16.2674H13.8528C13.8528 15.3633 14.0574 14.5784 14.4668 13.9126C14.8761 13.2469 15.4496 12.7319 16.1873 12.3675C16.925 12.0032 17.7751 11.821 18.7377 11.821C19.7273 11.821 20.5887 11.9964 21.3219 12.3473C22.0596 12.6936 22.6331 13.1749 23.0424 13.7912C23.4517 14.4074 23.6564 15.1136 23.6564 15.9098C23.6564 16.4316 23.5529 16.9466 23.346 17.4549C23.1436 17.9632 22.7815 18.5277 22.2597 19.1484C21.738 19.7647 21.0025 20.5046 20.0534 21.3682L18.036 23.3452V23.4396H23.8386V25.8281H13.9877Z"
								fill="white"
							/>
						</svg>
						<Select
							label="Sort carts in chosen pod by:"
							id="sort-select"
							name="sort"
							options={[
								{ value: "A - Z", label: "A - Z" },
								{ value: "Open - Closed", label: "Open - Closed" },
							]}
						/>
					</StyledSelectNumber>
				</Card>
				<PodCard
					name="Frank"
					status="open"
					image="/src/img/sample-cart.jpg"
					imageAlt="Sample food cart"
					description="Food cart description. Add a max character limit. Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
				>
					<ButtonGroup>
						<Button>Menu</Button>
						<Button>Regular hours</Button>
						<Button>More info</Button>
					</ButtonGroup>
				</PodCard>
				<PodCard
					name="Todd"
					status="open"
					image="/src/img/sample-cart.jpg"
					imageAlt="Sample food cart"
					description="Food cart description. Add a max character limit. Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
				>
					<ButtonGroup>
						<Button>Menu</Button>
						<Button>Regular hours</Button>
						<Button>More info</Button>
					</ButtonGroup>
				</PodCard>
				<PodCard
					name="Mary"
					status="open"
					image="/src/img/sample-cart.jpg"
					imageAlt="Sample food cart"
					description="Food cart description. Add a max character limit. Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
				>
					<ButtonGroup>
						<Button>Menu</Button>
						<Button>Regular hours</Button>
						<Button>More info</Button>
					</ButtonGroup>
				</PodCard>
				<PodCard
					name="Betty"
					status="open"
					image="/src/img/sample-cart.jpg"
					imageAlt="Sample food cart"
					description="Food cart description. Add a max character limit. Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
				>
					<ButtonGroup>
						<Button>Menu</Button>
						<Button>Regular hours</Button>
						<Button>More info</Button>
					</ButtonGroup>
				</PodCard>
				<PodCard
					name="Alice"
					status="closed"
					image="/src/img/sample-cart.jpg"
					imageAlt="Sample food cart"
					description="Food cart description. Add a max character limit. Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
				>
					<ButtonGroup>
						<Button>Menu</Button>
						<Button>Regular hours</Button>
						<Button>More info</Button>
					</ButtonGroup>
				</PodCard>
				<PodCard
					name="Dolly"
					status="closed"
					image="/src/img/sample-cart.jpg"
					imageAlt="Sample food cart"
					description="Food cart description. Add a max character limit. Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
				>
					<ButtonGroup>
						<Button>Menu</Button>
						<Button>Regular hours</Button>
						<Button>More info</Button>
					</ButtonGroup>
				</PodCard>
			</header>
		</StyledApp>
	);
}

export default App;
