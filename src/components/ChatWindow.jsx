const ChatWindow = ({ messages }) => {
  return (
    <div className="chat-window">
      {messages.map((msg, i) => (
        <div key={i} className="message-pair">
          <div className="user-message">{msg.message}</div>
          <div className="bot-message">{msg.reply}</div>
        </div>
      ))}
    </div>
  );
};

export default ChatWindow;