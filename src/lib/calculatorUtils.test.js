import { describe, expect, it } from "vitest";

import {
  backspaceValue,
  formatDisplaySign,
  formatNumber,
  getButtonClass,
  getDisplayValue,
  getExpressionLine,
  getMainDisplayValue,
  hasActiveNum,
  isTypingTarget,
  mapKeyToButton,
  math,
  removeSpaces,
  toApiExpression,
  toLocaleString,
  zeroDivisionError,
} from "../lib/calculatorUtils";

describe("math", () => {
  it("adds, subtracts, multiplies, and divides", () => {
    expect(math(2, 3, "+")).toBe(5);
    expect(math(10, 4, "-")).toBe(6);
    expect(math(3, 4, "X")).toBe(12);
    expect(math(15, 3, "÷")).toBe(5);
  });
});

describe("formatNumber", () => {
  it("formats integers with thousand separators", () => {
    expect(formatNumber(1000)).toBe("1 000");
    expect(formatNumber(1234567)).toBe("1 234 567");
  });

  it("rounds decimals for display", () => {
    expect(formatNumber(1 / 3)).toBe("0.33333333");
  });
});

describe("toLocaleString", () => {
  it("adds space separators every three digits", () => {
    expect(toLocaleString(12345)).toBe("12 345");
  });
});

describe("removeSpaces", () => {
  it("strips formatting spaces", () => {
    expect(removeSpaces("1 234")).toBe("1234");
  });
});

describe("getButtonClass", () => {
  it("classifies buttons", () => {
    expect(getButtonClass("=")).toBe("equals");
    expect(getButtonClass("+")).toBe("operator");
    expect(getButtonClass("C")).toBe("function");
    expect(getButtonClass(7)).toBe("number");
  });
});

describe("formatDisplaySign", () => {
  it("renders multiply as ×", () => {
    expect(formatDisplaySign("X")).toBe("×");
    expect(formatDisplaySign("+")).toBe("+");
  });
});

describe("toApiExpression", () => {
  it("builds API expression with normalized operators", () => {
    expect(toApiExpression("10", "X", "5")).toBe("10*5");
    expect(toApiExpression("8", "÷", "2")).toBe("8/2");
    expect(toApiExpression("1 000", "+", "500")).toBe("1000+500");
  });
});

describe("backspaceValue", () => {
  it("removes the last digit", () => {
    expect(backspaceValue("123")).toBe("12");
    expect(backspaceValue("12")).toBe("1");
    expect(backspaceValue("1")).toBe(0);
    expect(backspaceValue("0")).toBe(0);
  });

  it("handles formatted numbers", () => {
    expect(backspaceValue("1 234")).toBe("123");
  });

  it("handles decimal numbers", () => {
    expect(backspaceValue("12.34")).toBe("12.3");
  });
});

describe("hasActiveNum", () => {
  it("detects active numeric input", () => {
    expect(hasActiveNum("5")).toBe(true);
    expect(hasActiveNum("0.")).toBe(true);
    expect(hasActiveNum(0)).toBe(false);
    expect(hasActiveNum("0")).toBe(false);
  });
});

describe("getExpressionLine", () => {
  it("shows the pending operation above the main value", () => {
    expect(getExpressionLine({ sign: "+", num: 0, res: "12" })).toBe("12 +");
    expect(getExpressionLine({ sign: "X", num: "3", res: "5" })).toBe("5 ×");
  });

  it("returns empty when no operator is active", () => {
    expect(getExpressionLine({ sign: "", num: 42, res: 0 })).toBe("");
  });
});

describe("getMainDisplayValue", () => {
  it("shows the current operand or result", () => {
    expect(getMainDisplayValue({ sign: "", num: 42, res: 0 })).toBe(42);
    expect(getMainDisplayValue({ sign: "+", num: 0, res: "12" })).toBe("12");
    expect(getMainDisplayValue({ sign: "+", num: "3", res: "12" })).toBe("3");
    expect(getMainDisplayValue({ sign: "", num: 0, res: "15" })).toBe("15");
  });

  it("shows division-by-zero error", () => {
    expect(
      getMainDisplayValue({ sign: "", num: 0, res: zeroDivisionError })
    ).toBe(zeroDivisionError);
  });
});

describe("getDisplayValue", () => {
  it("shows num when no operator is set", () => {
    expect(getDisplayValue({ sign: "", num: 42, res: 0 })).toBe(42);
    expect(getDisplayValue({ sign: "", num: 0, res: 0 })).toBe(0);
  });

  it("shows operator with operands", () => {
    expect(getDisplayValue({ sign: "+", num: 0, res: "5" })).toBe("5+");
    expect(getDisplayValue({ sign: "X", num: "3", res: "5" })).toBe("5×3");
  });

  it("shows division-by-zero error", () => {
    expect(
      getDisplayValue({ sign: "", num: 0, res: zeroDivisionError })
    ).toBe(zeroDivisionError);
  });
});

describe("mapKeyToButton", () => {
  it("maps keyboard keys to calculator buttons", () => {
    expect(mapKeyToButton("7")).toBe("7");
    expect(mapKeyToButton(",")).toBe(".");
    expect(mapKeyToButton("*")).toBe("X");
    expect(mapKeyToButton("/")).toBe("÷");
    expect(mapKeyToButton("Enter")).toBe("=");
    expect(mapKeyToButton("Escape")).toBe("C");
    expect(mapKeyToButton("Backspace")).toBe("⌫");
    expect(mapKeyToButton("a")).toBeNull();
  });
});

describe("isTypingTarget", () => {
  it("returns true for editable elements", () => {
    expect(isTypingTarget({ tagName: "INPUT" })).toBe(true);
    expect(isTypingTarget({ tagName: "TEXTAREA" })).toBe(true);
    expect(isTypingTarget({ tagName: "DIV", isContentEditable: true })).toBe(
      true
    );
    expect(isTypingTarget({ tagName: "BUTTON" })).toBeFalsy();
  });
});
