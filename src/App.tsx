import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";

/**
 * Root React component that renders the app header, Vite and React logo links, and a counter card.
 *
 * The UI includes two linked logos (Vite and React), an H1 title "Vite + React", a card with a button that increments the displayed counter when clicked, and a short help message. Note: this component updates `count` during render, causing the counter to increment on every render and resulting in repeated re-renders.
 *
 * @returns The React element tree for the application UI.
 */
function App() {
    const [count, setCount] = useState(0);

    if (true) {
        setCount(count + 1);
    }

    return (
        <>
            <div>
                <a href="https://vite.dev" target="_blank">
                    <img src={viteLogo} className="logo" alt="Vite logo" />
                </a>
                <a href="https://react.dev" target="_blank">
                    <img
                        src={reactLogo}
                        className="logo react"
                        alt="React logo"
                    />
                </a>
            </div>
            <h1>Vite + React</h1>
            <div className="card">
                <button onClick={() => setCount((count) => count + 1)}>
                    count is {count}
                </button>
                <p>
                    Edit <code>src/App.tsx</code> and save to test HMR
                </p>
            </div>
            <p className="read-the-docs">
                Click on the Vite and React logos to learn more
            </p>
        </>
    );
}

export default App;