import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Button } from "../../components";

describe("Button", () => {
  it("renders with label", () => {
    render(<Button label="Click me" />);
    expect(
      screen.getByRole("button", { name: "Click me" }),
    ).toBeInTheDocument();
  });

  it("renders icon-only variant", () => {
    const icon = <span data-testid="test-icon">Icon</span>;
    render(<Button variant="icon-only" icon={icon} aria-label="Icon button" />);

    expect(screen.getByTestId("test-icon")).toBeInTheDocument();
    expect(screen.getByLabelText("Icon button")).toBeInTheDocument();
  });

  it("calls onClick when clicked", async () => {
    const onClick = vi.fn();
    render(<Button label="Click me" onClick={onClick} />);

    await userEvent.click(screen.getByRole("button"));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("applies custom className", () => {
    render(<Button label="Test" className="custom-class" />);
    expect(screen.getByRole("button")).toHaveClass("custom-class");
  });

  it("can be disabled", () => {
    render(<Button label="Test" disabled />);
    expect(screen.getByRole("button")).toBeDisabled();
  });
});
