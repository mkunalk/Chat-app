import { createContext } from "react";
export const context = createContext({user: null as null|string, socket: null as WebSocket|null});