import { useState, useEffect } from "react";

function Chat({ socket, username, room }) {

    const [currentMessage, setCurrentMessage]
    = useState("");

    const [messageList, setMessageList]
    = useState([]);

    const sendMessage = async () => {

        if (currentMessage !== "") {

            const messageData = {
                room: room,
                author: username,
                message: currentMessage,
                time:
                    new Date().getHours() +
                    ":" +
                    new Date().getMinutes()
            };

            await socket.emit(
                "send_message",
                messageData
            );

            setMessageList((list) => [
                ...list,
                messageData
            ]);

            setCurrentMessage("");
        }
    };

    useEffect(() => {

        socket.on(
            "receive_message",
            (data) => {

            setMessageList((list) => [
                ...list,
                data
            ]);
        });

    }, [socket]);

    return (
        <div className="chat-window">

            <div className="chat-header">
                <p>Live Chat</p>
            </div>

            <div className="chat-body">

                {messageList.map(
                  (messageContent, index) => {

                    return (

                      <div key={index}
                        className="message">

                        <p>
                          <strong>
                            {messageContent.author}
                          </strong>
                        </p>

                        <p>
                          {messageContent.message}
                        </p>

                        <span>
                          {messageContent.time}
                        </span>

                      </div>
                    );
                })}
            </div>

            <div className="chat-footer">

                <input
                    type="text"
                    value={currentMessage}
                    placeholder="Type message..."
                    onChange={(e) =>
                        setCurrentMessage(
                          e.target.value
                        )
                    }
                />

                <button onClick={sendMessage}>
                    Send
                </button>

            </div>
        </div>
    );
}

export default Chat;