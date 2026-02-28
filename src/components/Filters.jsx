import React, { useState } from "react";
import Card from "./Card";
import Select from "./Select";
import IconFilter from "./IconFilter";

const Pods = [
	{ value: "ne-barley-pod", label: "NE Barley Pod, 6035 NE Halsey St (at 60th)" },
	{ value: "cartopia", label: "Cartopia Food Carts, 1207 SE Hawthorne" },
	{ value: "hinterland", label: "Hinterland Bar & Food Carts, 2216 SE 50th Ave" },
];

const FilterCarts = [
	{ value: "alpha", label: "Show carts by name, A-Z" },
	{ value: "open", label: "Show open carts first" },
];

function Filters({ onPodSelect, showFilters, onShowFiltersChange }) {
	const [podValue, setPodValue] = useState("");
	const [filterValue, setFilterValue] = useState("");

	const handlePodSelect = (e) => {
		const value = e.target.value;
		setPodValue(value);
		if (value !== "") {
			onShowFiltersChange?.(true);
			const selected = Pods.find((p) => p.value === value);
			if (onPodSelect && selected) onPodSelect(selected.label);
		} else {
			onShowFiltersChange?.(false);
			setFilterValue("");
			if (onPodSelect) onPodSelect("");
		}
	};

	return (
		<div>
			<Card>
				<div className="mb3">
					{/* <h2 className="mb1 f3 fw6 lh-title">Filters</h2> */}
					<div className="flex items-center mb2">
						<div className="title-icon mr2">
							<IconFilter />
						</div>
						<h2 className="f3 fw6 lh-title">Filters</h2>
					</div>
					{/*
					<p className="f5 lh-copy">
						Start by choosing a food cart pod. Once you've chosen a pod, you can filter the
						carts in that pod alphabetically, or based on who's open now!
					</p>
					*/}
				</div>
				<div className="mv0">
					<Select
						label="Available food cart pods"
						id="pod-select"
						name="pod"
						value={podValue}
						options={[
							{ value: "", label: "Choose a food cart pod", disabled: true },
							...Pods,
						]}
						onSelect={handlePodSelect}
					/>
				</div>
				{showFilters && (
					<div className="mt3">
						<Select
							label="Filter carts in this pod"
							id="pod-filter"
							name="filter"
							value={filterValue}
							onSelect={(e) => setFilterValue(e.target.value)}
							options={FilterCarts}
						/>
					</div>
				)}
			</Card>
		</div>
	);
}

export default Filters;
