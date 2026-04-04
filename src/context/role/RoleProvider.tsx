import { useReducer } from "react";
import { initialState, RoleContext } from "./RoleContext"
import { RoleReducer } from "./RoleReducer";

function RoleProvider() {
    const [state, dispatch] = useReducer(RoleReducer, initialState);

  return (
    <RoleContext.Provider value={{ state, dispatch }}>

    </RoleContext.Provider>
  )
}

export default RoleProvider