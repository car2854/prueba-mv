import type { UserModel } from "../models/UserModel"
import type { Actions } from "./actionsType"

export type UserContextType = {
  users: UserModel[],
  // setUsers: React.Dispatch<React.SetStateAction<UserModel[]>>
  dispatch: React.ActionDispatch<[actions: Actions]>
}