import React from "react";
import { payloadAction } from "../types/actionType";

export type initialState = {
    role : string;
}

export const initialState : initialState = {
    role : 'viewer'
}

type RoleContextType = {
    state : initialState;
    dispatch : React.Dispatch<payloadAction>;
}

export const RoleContext = React.createContext<RoleContextType>({
    state : initialState,
    dispatch : () => null
});