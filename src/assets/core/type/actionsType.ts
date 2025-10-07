import type { UserModel } from "../models/UserModel";

export type Actions = 
  { type: 'SET_USERS', users: UserModel[] } |
  { type: 'ADD_USER', newUser: UserModel } |
  { type: 'REMOVE_USER', idUser: number };