import { useReducer, useState, type ReactNode } from "react"
import { UserContext } from "../../context/userContext"
import type { UserModel } from "../../core/models/UserModel"
import type { Actions } from "../../core/type/actionsType"

type UserProvidersProps = {
  children: ReactNode
}

const reducer = (state: UserModel[], actions: Actions) : UserModel[] => {

  switch (actions.type) {
    case 'ADD_USER':
      return [...state, actions.newUser];
    case 'REMOVE_USER':
      return state.filter((u) => u.id != actions.idUser);
    case 'SET_USERS':
      return actions.users;
    default:
      return state;
  }
}

const initialUsers = (state: UserModel[]) : UserModel[] => {
  const data = localStorage.getItem('users');
  if (data) {
    state = JSON.parse(data);
  }
  return state;
}

export const UserProviders = ({children} : UserProvidersProps) => {

  const [users, dispatch] = useReducer(reducer, [], initialUsers);

  return (
    <UserContext.Provider value={{
      users,
      dispatch
    }}>
      {children}
    </UserContext.Provider>
  )
}