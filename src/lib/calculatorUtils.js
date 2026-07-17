export const MAX_DECIMALS = 12;
export const DISPLAY_DECIMALS = 8;
export const zeroDivisionError = "Can't divide with 0";

export const toLocaleString = (num) =>
  String(num).replace(/(?<!\..*)(\d)(?=(?:\d{3})+(?:\.|$))/g, "$1 ");

export const removeSpaces = (num) => num.toString().replace(/\s/g, "");

export const roundResult = (value) => {
  if (!Number.isFinite(value)) return value;
  return Number.parseFloat(value.toFixed(MAX_DECIMALS));
};

export const formatNumber = (value) => {
  const rounded = roundResult(Number(value));
  if (!Number.isFinite(rounded)) return value;

  const display = Number.isInteger(rounded)
    ? rounded
    : Number.parseFloat(rounded.toFixed(DISPLAY_DECIMALS));

  return toLocaleString(display);
};

export const math = (a, b, sign) => {
  const result =
    sign === "+" ? a + b : sign === "-" ? a - b : sign === "X" ? a * b : a / b;
  return roundResult(result);
};

export const getButtonClass = (btn) => {
  if (btn === "=") return "equals";
  if (["÷", "X", "-", "+"].includes(btn)) return "operator";
  if (["C", "⌫", "%"].includes(btn)) return "function";
  return "number";
};

export const formatDisplaySign = (sign) => (sign === "X" ? "×" : sign);

export const toApiOperator = (sign) => {
  if (sign === "X") return "*";
  if (sign === "÷") return "/";
  return sign;
};

export const toApiExpression = (res, sign, num) =>
  `${removeSpaces(res)}${toApiOperator(sign)}${removeSpaces(num)}`;

export const backspaceValue = (value) => {
  const raw = removeSpaces(value).toString();
  if (!raw || raw === "0") return 0;

  const shortened = raw.slice(0, -1);
  if (!shortened || shortened === "-") return 0;
  if (shortened.endsWith(".")) return shortened;
  if (shortened.includes(".")) return toLocaleString(shortened);

  return toLocaleString(Number(shortened));
};

export const hasActiveNum = (num) => {
  const raw = removeSpaces(num);
  return raw.length > 0 && (raw !== "0" || num.toString().endsWith("."));
};

export const getExpressionLine = ({ sign, res }) => {
  if (res === zeroDivisionError || !sign) return "";
  if (res === undefined || res === null || res === "") return "";
  return `${res} ${formatDisplaySign(sign)}`;
};

export const getMainDisplayValue = ({ sign, num, res }) => {
  if (res === zeroDivisionError) return res;
  if (sign && hasActiveNum(num)) return num;
  if (sign) return res || 0;
  return num || res || 0;
};

export const getDisplayValue = ({ sign, num, res }) => {
  if (res === zeroDivisionError) return res;

  if (!sign) {
    return num || res || 0;
  }

  const left = res !== undefined && res !== null && res !== "" ? res : "";
  const operator = formatDisplaySign(sign);
  const hasSecondOperand = num !== 0 && num !== "0" && num !== "";

  if (hasSecondOperand) {
    return `${left}${operator}${num}`;
  }
  return `${left}${operator}`;
};

export const mapKeyToButton = (key) => {
  if (key >= "0" && key <= "9") return key;
  if (key === "." || key === ",") return ".";
  if (key === "+") return "+";
  if (key === "-") return "-";
  if (key === "*" || key === "x" || key === "X") return "X";
  if (key === "/" || key === "÷") return "÷";
  if (key === "%") return "%";
  if (key === "Enter" || key === "=") return "=";
  if (key === "Escape") return "C";
  if (key === "Backspace" || key === "Delete") return "⌫";
  return null;
};

export const isTypingTarget = (target) => {
  const tag = target.tagName;
  return tag === "INPUT" || tag === "TEXTAREA" || target.isContentEditable;
};
