import React from "react";

const ChatList = ({ users, selectedUser, onSelectUser }) => {
  return (
    <div className="chat-list">
      <h2>Chats</h2>
      {users.map((user, idx) => (
        <div
          key={idx}
          className={`chat-user ${selectedUser === user ? "active" : ""}`}
          onClick={() => onSelectUser(user)}
        >
          <div className="avatar">{user[0].toUpperCase()}</div>
          <div className="username">{user}</div>
        </div>
      ))}
    </div>
  );
};

export default ChatList;