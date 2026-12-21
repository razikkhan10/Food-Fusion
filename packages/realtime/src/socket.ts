/**
 * socket.ts - one shared Socket.IO connection per browser tab (lazy singleton).
 * Auth: withCredentials sends the httpOnly session cookie.
 */
import { io, type Socket } from "socket.io-client";

let socket: Socket | null = null;

export function getSocket(): Socket {
  if (!socket) {
    socket = io(process.env.NEXT_PUBLIC_SOCKET_URL!, {
      withCredentials: true,
      transports: ["websocket"],
      reconnectionDelayMax: 5000,
    });
  }
  return socket;
}
