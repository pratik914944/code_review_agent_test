import React from "react";
import UserList from "./components/UserList";

export default function App() {
    return (
        <div style={{ padding: 20 }}>
            <h1>User Dashboard</h1>
            <UserList />
        </div>
    );
}
