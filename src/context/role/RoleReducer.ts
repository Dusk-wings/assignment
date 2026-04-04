import { payloadAction } from "../types/actionType";
import { initialState } from "./RoleContext";

export const RoleReducer = (state : initialState, action : payloadAction) => {
    switch(action.type){
        case 'SET_ROLE_ADMIN' : 
            return {
                ...state,
                role : 'admin' 
            }
        case 'SET_ROLE_VIEWER' : 
            return {
                ...state,
                role : 'viewer'
            }
        default : 
            return state;
    }
}