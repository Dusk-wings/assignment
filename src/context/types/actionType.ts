type payloadType = Record<string, string>;

type action =
  | "TOGGLE_THEME"
  | "SET_ROLE_ADMIN"
  | "SET_ROLE_VIEWER"
  | "CREATE_TRANSACTION"
  | "DELETE_TRANSACTION"
  | "UPDATE_TRANSACTION";

export type payloadAction = {
  type: action;
  payload?: payloadType;
};
