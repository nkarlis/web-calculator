import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi, beforeEach } from "vitest";

import Calculator from "./Calculator";

vi.mock("../api/client", () => ({
  saveCalculation: vi.fn(() => Promise.resolve(true)),
}));

import { saveCalculation } from "../api/client";

const getDisplay = () => screen.getByText(/./, { selector: ".screen-value" });

const click = async (user, label) => {
  await user.click(screen.getByRole("button", { name: String(label) }));
};

describe("Calculator", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("starts with 0 on the screen", () => {
    render(<Calculator />);
    expect(getDisplay()).toHaveTextContent("0");
  });

  it("builds multi-digit numbers", async () => {
    const user = userEvent.setup();
    render(<Calculator />);

    await click(user, 1);
    await click(user, 2);
    await click(user, 3);

    expect(getDisplay()).toHaveTextContent("123");
  });

  it("performs addition", async () => {
    const user = userEvent.setup();
    render(<Calculator />);

    await click(user, 2);
    await click(user, "+");
    await click(user, 3);
    await click(user, "=");

    expect(getDisplay()).toHaveTextContent("5");
  });

  it("performs chained operations", async () => {
    const user = userEvent.setup();
    render(<Calculator />);

    await click(user, 1);
    await click(user, 0);
    await click(user, "÷");
    await click(user, 2);
    await click(user, "X");
    await click(user, 3);
    await click(user, "=");

    expect(getDisplay()).toHaveTextContent("15");
  });

  it("shows division-by-zero error", async () => {
    const user = userEvent.setup();
    render(<Calculator />);

    await click(user, 5);
    await click(user, "÷");
    await click(user, 0);
    await click(user, "=");

    expect(getDisplay()).toHaveTextContent("Can't divide with 0");
  });

  it("clears the calculator", async () => {
    const user = userEvent.setup();
    render(<Calculator />);

    await click(user, 9);
    await click(user, "C");

    expect(getDisplay()).toHaveTextContent("0");
  });

  it("saves calculation on equals", async () => {
    const onCalculationSaved = vi.fn();
    const user = userEvent.setup();
    render(
      <Calculator onCalculationSaved={onCalculationSaved} />
    );

    await click(user, 4);
    await click(user, "+");
    await click(user, 6);
    await click(user, "=");

    expect(saveCalculation).toHaveBeenCalledWith("4+6");
    await vi.waitFor(() => expect(onCalculationSaved).toHaveBeenCalled());
  });

  it("responds to keyboard input", async () => {
    const user = userEvent.setup();
    render(<Calculator />);

    await user.keyboard("78+2=");
    expect(getDisplay()).toHaveTextContent("80");
  });
});
