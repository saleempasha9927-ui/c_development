
import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import App from "./App";

describe("React Application Tests", () => {

  it("should display the main heading", () => {
    render(<App />);

    const heading = screen.getByRole("heading", {
      name: "My second CI/CD Project",
    });

    expect(heading).toBeInTheDocument();
  });

  it("should display the Start Learning button", () => {
    render(<App />);

    const button = screen.getByRole("button", {
      name: "Start Learning",
    });

    expect(button).toBeInTheDocument();
  });

});
