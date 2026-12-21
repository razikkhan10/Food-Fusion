"use client";
/**
 * useOrderRealtime - joins the branch room; when an order event arrives it invalidates the
 * TanStack Query cache so lists refetch. Plays a sound for NEW orders (kitchen/cashier).
 */
import { useEffect } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { getSocket } from "./socket";
import { SOCKET_EVENTS } from "./events";

export function useOrderRealtime(branchId: string, opts: { sound?: boolean } = {}) {
  const qc = useQueryClient();

  useEffect(() => {
    const socket = getSocket();
    socket.emit("join", `branch:${branchId}:orders`);

    const refresh = () => qc.invalidateQueries({ queryKey: ["orders", branchId] });
    const onCreated = () => {
      refresh();
      if (opts.sound) new Audio("/sounds/new-order.mp3").play().catch(() => {}); // autoplay may be blocked
    };

    socket.on(SOCKET_EVENTS.orderCreated, onCreated);
    socket.on(SOCKET_EVENTS.orderStatusChanged, refresh);
    return () => {
      // Remove only OUR handlers (do not strip handlers of other components).
      socket.off(SOCKET_EVENTS.orderCreated, onCreated);
      socket.off(SOCKET_EVENTS.orderStatusChanged, refresh);
    };
  }, [branchId, qc, opts.sound]);
}
