import { useRef, useEffect, RefObject, useState } from "react";

type WSState = "connecting" | "ready" | "error";

/**
 * Custom hook to manage a WebSocket connection.
 */
export const useWebSocket = ({
  address,
  onMessageHandlers,
  onError,
}: {
  /**
   * WebSocket server address (e.g. ws://localhost:8080)
   */
  address: string;
  /**
   * Handlers for incoming messages
   */
  onMessageHandlers?: ((event: MessageEvent) => void)[];
  /**
   * Handler for connection errors
   */
  onError?: (event: Event) => void;
}): {
  /**
   * Reference to the WebSocket instance
   */
  socketRef: RefObject<WebSocket | null>;
  /**
   * Current state of the WebSocket connection
   */
  state: WSState;
} => {
  const [state, setState] = useState<WSState>("connecting");
  const socketRef = useRef<WebSocket | null>(null);

  useEffect(() => {
    if (socketRef.current) {
      return;
    }

    socketRef.current = new WebSocket(address);
    socketRef.current.addEventListener("open", () => {
      setState("ready");
    });
    socketRef.current.addEventListener("error", (e) => {
      setState("error");
      onError?.(e);
    });
    onMessageHandlers?.forEach((h) => {
      socketRef.current?.addEventListener("message", h);
    });

    return () => {
      socketRef.current?.close();
    };
  }, []);

  return {
    socketRef,
    state,
  };
};
