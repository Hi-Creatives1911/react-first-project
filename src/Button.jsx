import React from "react";
import "./App.css";

function Button(props) {
  return (
    <button onClick={props.onClick} className="App-button">
      {props.value}
    </button>
  );
}

function OppButton(props) {
  return (
    <button onClick={props.onClick} className="App-OppButton">
      {props.value}
    </button>
  );
}
export { Button, OppButton };
