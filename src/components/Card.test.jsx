import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import Card from "./Card.jsx";

describe("Card", () => {
	it("renders children", () => {
		render(<Card>Hello</Card>);
		expect(screen.getByText("Hello")).toBeInTheDocument();
	});
});
