import { useEffect, useRef, useState } from "react";
import "./App.css";

function App() {
  const inputRef = useRef(null);
  const [res, setRes] = useState("");
  const [msg, setMsg] = useState("");
  const [socket, setSocket] = useState();

  
  function sendMessage() {
    if (!socket) {
      return;
    }
    // @ts-ignore
    const input = inputRef.current?.value;
    setMsg(input);
    // @ts-ignore
    socket.send(input);

    // @ts-ignore
    // inputRef.current?.value = "";
    console.log(input);
  }
  console.log(res);

  useEffect(() => {
    const ws = new WebSocket("ws://localhost:8080");
    // @ts-ignore
    setSocket(ws);
    ws.onmessage = (ev) => {
      // @ts-ignore
      setRes(ev.data);
    };
  }, []);
  return (
    <div className="w-screen h-screen flex items-center flex-col justify-center bg-[#212121]">
      <div className="flex items-center justify-center flex-col bg-amber-50 px-4 py-6 rounded-xl">
        <div className="w-full h-auto bg-[#949494] rounded-md px-2 py-1">
          <div className="w-full h-auto p-1 flex items-center justify-end">
            {msg}
          </div>
          <div className="w-full h-auto p-1 flex items-center justify-start">
            {res}
          </div>
        </div>

        <div className="flex items-center justify-center">
          <input
            type="text"
            ref={inputRef}
            className="border px-2 py-1 rounded-md"
            placeholder="Type here !!"
          />
          <button
            className="border-none bg-blue-500 w-full px-2 py-1 rounded-md cursor-pointer"
            onClick={sendMessage}
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
