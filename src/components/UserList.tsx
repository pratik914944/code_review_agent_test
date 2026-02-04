import React, { useEffect, useState } from "react";
import { fetchUsers } from "../utils/api";
import UserCard from "./UserCard";

export default function UserList() {
    const [users, setUsers] = useState([]);

    useEffect(() => {
        fetchUsers().then((data) => {
            setUsers(data);
        });
    }, []); // ❌ missing dependency warning

    return (
        <div>
            {users.map((user, index) => (
                <UserCard user={user} index={index} />
                // ❌ missing key
            ))}
        </div>
    );
}
