import { createContext } from "react";
import type { UserContextType } from "../core/type/userContextType";

export const UserContext = createContext<UserContextType | undefined>(undefined);