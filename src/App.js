import "./App.css";
import React from "react";
import { evaluate } from "mathjs";
import { useState, useEffect } from "react";
import { Button, OppButton } from "./Button";

function App() {
  const oppBtn = ["+", "-", "*", "/", "X", "."];

  const [value, setValue] = useState("0");
  const [topNote, setTopNote] = useState("");
  const [result, setResult] = useState("(0)");

  const clearInput = () => {
    setTopNote("");
    setValue("0");
  };

  const handleButtonClick = (key) => {
    setValue((prev) => {
      if (prev.length < 14) {
        return prev === "0" ? key : (prev + key).toString();
      } else {
        setTopNote("max");
        return prev;
      }
    });
  };

  const handleOppButtonClick = (key) => {
    setValue((prev) => {
      let newValue;

      if (oppBtn.includes(prev.slice(-1))) {
        newValue = prev.slice(0, -1) + key;
      } else if (prev.length < 14) {
        newValue = prev + key;
      } else {
        setTopNote("max");
        newValue = prev;
      }

      try {
        const evalResult = evaluate(prev);
        setResult(evalResult);
      } catch (err) {
        setTopNote("Err");
        setResult((prev) => {
          return prev;
        });
      }

      return newValue;
    });
  };

  const handleDeleteClick = () => {
    setTopNote("");
    setValue((prev) => {
      return prev !== "0" ? prev.slice(0, -1) : "0";
    });
  };

  const handleEqualClick = () => {
    try {
      setValue((prev) => {
        if (oppBtn.includes(prev.slice(-1))) {
          console.log("Last character is an operator, removing it");
          prev = prev.slice(0, -1);
          setResult(evaluate(prev));
        } else {
          const evalResult = evaluate(prev);
          setTopNote("");
          setResult(evalResult);
          console.log("Evaluation result:", evalResult);
        }
        return "0";
      });
    } catch (err) {
      setTopNote("Error");
      setResult("0");
      setValue("0");
      console.error("Error evaluating expression:", err);
    }
  };

  useEffect(() => {
    const handleKeyPress = (e) => {
      const key = e.key;

      if (oppBtn.includes(key) || !isNaN(key)) {
        e.preventDefault();
      }

      console.log("key pressed:", key, "code:", e.code, "shift:", e.shiftKey);

      if (!isNaN(key) && key !== " ") {
        handleButtonClick(key);
      } else if (["+", "-", "*", "/", "^", "."].includes(key)) {
        handleOppButtonClick(key);
      } else if (key === "Enter" || key === "=") {
        e.preventDefault();
        handleEqualClick();
      } else if (key === "Backspace") {
        handleDeleteClick();
      } else if (key === "Escape" || key === "c" || key === "C") {
        clearInput();
      }
    };

    window.addEventListener("keydown", handleKeyPress);
    return () => window.removeEventListener("keydown", handleKeyPress);
  }, []);

  return (
    <>
      <div className="App-main">
        <h1 className="App-title">CalcApp</h1>
        <div className="App-container">
          <div className="App-Display">
            <span>{topNote}</span>
            <span className="result">{result}</span>
            <input
              type="text"
              placeholder="0"
              className="App-input"
              maxLength={15}
              readOnly
              value={value}
            />
          </div>
          <div className="App-buttContainer">
            <OppButton
              onClick={clearInput}
              value="C"
              className="App-OppButton"
            />
            <OppButton
              onClick={() => {
                handleOppButtonClick("+");
              }}
              value="+"
            />
            <OppButton
              onClick={() => {
                handleOppButtonClick("-");
              }}
              value="-"
            />
            <OppButton
              onClick={() => {
                handleOppButtonClick("*");
              }}
              value="*"
            />
            <OppButton
              onClick={() => {
                handleOppButtonClick("/");
              }}
              value="/"
            />
            <OppButton onClick={handleDeleteClick} value="del" />
            <Button
              onClick={() => {
                handleButtonClick("9");
              }}
              value="9"
            />
            <Button
              onClick={() => {
                handleButtonClick("8");
              }}
              value="8"
            />
            <Button
              onClick={() => {
                handleButtonClick("7");
              }}
              value="7"
            />
            <Button
              onClick={() => {
                handleButtonClick("6");
              }}
              value="6"
            />
            <Button
              onClick={() => {
                handleButtonClick("5");
              }}
              value="5"
            />
            <Button
              onClick={() => {
                handleButtonClick("4");
              }}
              value="4"
            />
            <Button
              onClick={() => {
                handleButtonClick("3");
              }}
              value="3"
            />
            <Button
              onClick={() => {
                handleButtonClick("2");
              }}
              value="2"
            />
            <Button
              onClick={() => {
                handleButtonClick("1");
              }}
              value="1"
            />
            <Button
              onClick={() => {
                handleButtonClick("0");
              }}
              value="0"
            />
            <Button
              onClick={() => {
                handleButtonClick("00");
              }}
              value="00"
            />
            <Button
              onClick={() => {
                handleOppButtonClick(".");
              }}
              value="."
            />
            <OppButton
              onClick={() => {
                handleEqualClick();
              }}
              value="="
            />
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
