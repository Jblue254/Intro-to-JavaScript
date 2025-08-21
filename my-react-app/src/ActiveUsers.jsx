const users = [
    { id: 1, name: "Alice", active: true },
    { id: 2, name: "Bob", active: true },
    { id: 3, name: "Charlie", active: true },
];

function ActiveUsersList() {
    return (
        <>
        <ul>
            {users.filter(user => !user.active).map(user => (
                <li key={user.id}>{user.name}</li>
            ))}
        </ul>
        <img src="public\Images\optimized_large_thumb_stage.jpg" alt="image.jpg"/>
        </>
    );
}

export default ActiveUsersList