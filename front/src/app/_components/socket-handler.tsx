"use client";

import { useWebSocket } from "@/hooks/use-websocket";
import { env } from "@/config/env";
import { MessageForm } from "./message-form";

export const SocketHandler = () => {
  const { socketRef } = useWebSocket({
    address: env.WS_URL,
    onMessageHandlers: [
      (e) => {
        console.log("msg from server ", e.data);
      },
    ],
    onError: (e) => {
      console.log(e);
    },
  });

  return (
    <>
      <MessageForm socketRef={socketRef} />
      {/* TODO: add a recieved messages board view */}
    </>
  );
};
