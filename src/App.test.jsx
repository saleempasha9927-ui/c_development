
import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import App from "./App";

describe("React Application Tests", () => {
  it("should display the main heading", () => {
    render(<App />);

    const heading = screen.getByRole("heading", {
      name: "My CI/CD Pipeline 🚀",
    });

    expect(heading).toBeInTheDocument();
  });

  it("should display the Test CI/CD button", () => {
    render(<App />);

    const button = screen.getByRole("button", {
      name: "Test CI/CD",
    });

    expect(button).toBeInTheDocument();
  });
});
