import React from "react";
import { Provider } from "jotai";
import InputBar from "./components/InputBar";
import { Sidebar } from "./components/Sidebar";
import { ChatBox } from "./components/ChatBox";

function App() {
  return (
    <Provider>
      <div className="flex h-screen bg-gray-50">
        <Sidebar />
        <div className="flex-1 flex flex-col">
          <ChatBox />
          <InputBar />
        </div>
      </div>
    </Provider>
  );
}
export default App;

