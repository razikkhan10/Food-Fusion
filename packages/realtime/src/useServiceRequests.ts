"use client";
/** useServiceRequests - listens for customer "service bell" presses and calls your handler (e.g. toast). */
import { useEffect } from "react";
import { getSocket } from "./socket";
import { SOCKET_EVENTS } from "./events";

export interface ServiceRequestEvent {
  tableId: string;
  tableLabel: string;
  kind: string;
}

export function useServiceRequests(branchId: string, onRequest: (e: ServiceRequestEvent) => void) {
  useEffect(() => {
    const socket = getSocket();
    socket.emit("join", `branch:${branchId}:service`);
    socket.on(SOCKET_EVENTS.serviceRequested, onRequest);
    return () => {
      socket.off(SOCKET_EVENTS.serviceRequested, onRequest);
    };
  }, [branchId, onRequest]);
}
