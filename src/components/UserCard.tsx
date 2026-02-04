import React from "react";

export default function UserCard({ user, index }) {
    function handleClick() {
        console.log("Clicked user:", user.name);
    }

    return (
        <div
            onClick={handleClick} // ❌ inline handler recreated every render
            style={{
                border: "1px solid gray",
                marginBottom: 8,
                padding: 10,
                cursor: "pointer",
            }}
        >
            <h3>
                {index + 1}. {user.name}
            </h3>
            <p>{user.email}</p>
        </div>
    );
}
