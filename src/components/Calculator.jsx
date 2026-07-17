import { useCallback, useEffect, useRef, useState } from "react";

import { saveCalculation } from "../api/client";
import {
  backspaceValue,
  formatNumber,
  getButtonClass,
  getDisplayValue,
  hasActiveNum,
  isTypingTarget,
  mapKeyToButton,
  math,
  removeSpaces,
  toApiExpression,
  toLocaleString,
  zeroDivisionError,
} from "../lib/calculatorUtils";
import Wrapper from "./Wrapper";
import Screen from "./Screen";
import ButtonBox from "./ButtonBox";
import Button from "./Button";

const btnValues = [
  ["⌫", "C", "%", "÷"],
  [7, 8, 9, "X"],
  [4, 5, 6, "-"],
  [1, 2, 3, "+"],
  [0, ".", "="],
];

const Calculator = ({ onCalculationSaved }) => {
  const [calc, setCalc] = useState({
    sign: "",
    num: 0,
    res: 0,
  });
  const calcRef = useRef(calc);

  useEffect(() => {
    calcRef.current = calc;
  }, [calc]);

  const handleButton = useCallback(
    (btn) => {
      const value = String(btn);

      if (btn === "C") {
        setCalc({ sign: "", num: 0, res: 0 });
        return;
      }

      if (btn === "=") {
        const prev = calcRef.current;
        if (!prev.sign || !prev.num) return;

        if (prev.num === "0" && prev.sign === "÷") {
          setCalc({ ...prev, res: zeroDivisionError, sign: "", num: 0 });
          return;
        }

        const expression = toApiExpression(prev.res, prev.sign, prev.num);
        saveCalculation(expression).then((ok) => {
          if (ok) onCalculationSaved?.();
        });

        setCalc({
          ...prev,
          res: formatNumber(
            math(
              Number(removeSpaces(prev.res)),
              Number(removeSpaces(prev.num)),
              prev.sign
            )
          ),
          sign: "",
          num: 0,
        });
        return;
      }

      setCalc((prev) => {
        if (prev.res === zeroDivisionError) {
          return { sign: "", num: 0, res: 0 };
        }

        if (btn === "⌫") {
          if (hasActiveNum(prev.num)) {
            return { ...prev, num: backspaceValue(prev.num) };
          }
          if (prev.sign) {
            return { ...prev, sign: "", num: prev.res, res: 0 };
          }
          const rawRes = removeSpaces(prev.res);
          if (rawRes && rawRes !== "0") {
            return { ...prev, res: backspaceValue(prev.res), num: 0 };
          }
          return prev;
        }

        if (btn === "%") {
          const num = prev.num ? parseFloat(removeSpaces(prev.num)) : 0;
          const res = prev.res ? parseFloat(removeSpaces(prev.res)) : 0;
          return {
            ...prev,
            num: formatNumber(num / 100),
            res: formatNumber(res / 100),
            sign: "",
          };
        }

        if (btn === "÷" || btn === "X" || btn === "-" || btn === "+") {
          return {
            ...prev,
            sign: value,
            res: !prev.num
              ? prev.res
              : !prev.res
              ? prev.num
              : formatNumber(
                  math(
                    Number(removeSpaces(prev.res)),
                    Number(removeSpaces(prev.num)),
                    prev.sign
                  )
                ),
            num: 0,
          };
        }

        if (btn === ".") {
          return {
            ...prev,
            num: !prev.num.toString().includes(".") ? prev.num + value : prev.num,
          };
        }

        if (removeSpaces(prev.num).length >= 16) return prev;

        return {
          ...prev,
          num:
            removeSpaces(prev.num) % 1 === 0 && !prev.num.toString().includes(".")
              ? toLocaleString(Number(removeSpaces(prev.num + value)))
              : toLocaleString(prev.num + value),
          res: !prev.sign ? 0 : prev.res,
        };
      });
    },
    [onCalculationSaved]
  );

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (isTypingTarget(e.target)) return;

      const btn = mapKeyToButton(e.key);
      if (!btn) return;

      e.preventDefault();
      handleButton(btn);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [handleButton]);

  return (
    <Wrapper>
      <Screen value={getDisplayValue(calc)} />
      <ButtonBox>
        {btnValues.flat().map((btn) => (
          <Button
            key={btn}
            className={getButtonClass(btn)}
            value={btn}
            onClick={() => handleButton(btn)}
          />
        ))}
      </ButtonBox>
    </Wrapper>
  );
};

export default Calculator;
