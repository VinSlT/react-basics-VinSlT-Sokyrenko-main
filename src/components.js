import React, { useState } from "react";

// 1.1 
function Welcome() {
  return <h1>Welcome to React!</h1>;
}

// 1.2 
function UserCard({ name }) {
  return <h2>User: {name}</h2>;
}

// 1.3 
function Button({ text }) {
  return <button>{text}</button>;
}

// 2.1 
function ProductInfo({ name, price }) {
  return (
    <div>
      <h3>{name}</h3>
      <p>Price: ${price}</p>
    </div>
  );
}

// 2.2 
function StudentList({ students }) {
  return (
    <ul>
      {students.map((s, i) => (
        <li key={i}>{s}</li>
      ))}
    </ul>
  );
}

// 3.1 
function Counter() {
  const [count, setCount] = useState(0);
  return (
    <div>
      <p>{count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  );
}

// 3.2 
function TextInput() {
  const [text, setText] = useState("");

  return (
    <div>
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        data-testid="input-field"
      />
      <p data-testid="display-text">{text}</p>
    </div>
  );
}
// 4.1 
function ClickTracker() {
  const [clicks, setClicks] = useState(0);
  return <button onClick={() => setClicks(clicks + 1)}>Clicked {clicks}</button>;
}

// 4.2 
function ToggleButton() {
  const [on, setOn] = useState(false);
  return <button onClick={() => setOn(!on)}>{on ? "ON" : "OFF"}</button>;
}

// 5.1  
function LoginStatus({ isLoggedIn }) {
  return <div>{isLoggedIn ? "Welcome back!" : "Please log in"}</div>;
}
 
export {
  Welcome,
  UserCard,
  Button,
  ProductInfo,
  StudentList,
  Counter,
  TextInput,
  ClickTracker,
  ToggleButton,
  LoginStatus
};