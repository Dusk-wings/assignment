type payloadType = Record<string, string>;

type action =
  | "TOGGLE_THEME"
  | "TOGGLE_ROLE"
  | "CREATE_TRANSACTION"
  | "DELETE_TRANSACTION"
  | "UPDATE_TRANSACTION";

export type payloadAction = {
  type: action;
  payload?: payloadType;
};
