import { useState } from "react";
import io from "socket.io-client";

import Chat from "./Chat";

const socket = io.connect(
  "https://chat-app-backend-3abx.onrender.com"
);

function App() {

  const [username, setUsername] = useState("");
  const [room, setRoom] = useState("");
  const [showChat, setShowChat] = useState(false);

  const joinRoom = () => {

    if (username !== "" && room !== "") {

      socket.emit("join_room", room);

      setShowChat(true);
    }
  };

  return (
    <div className="App">

      {!showChat ? (

        <div className="joinChatContainer">

          <h2>Join Chat</h2>

          <input
            type="text"
            placeholder="Username"
            onChange={(e) =>
              setUsername(e.target.value)
            }
          />

          <input
            type="text"
            placeholder="Room ID"
            onChange={(e) =>
              setRoom(e.target.value)
            }
          />

          <button onClick={joinRoom}>
            Join Room
          </button>

        </div>

      ) : (

        <Chat
          socket={socket}
          username={username}
          room={room}
        />

      )}

    </div>
  );
}

export default App;