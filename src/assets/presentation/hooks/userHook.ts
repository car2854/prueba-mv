import { useCallback, useEffect } from "react";
import type { UserModel } from "../../core/models/UserModel"
import { getUserContext } from "../helpers/getUserContext";

export const userHook = () => {

  const {users, dispatch} = getUserContext();

  const onAddUser = useCallback(
    (newUser: UserModel) => {
      dispatch({
        type: 'ADD_USER',
        newUser: newUser
      });
    },[],
  );

  useEffect(() => {
    localStorage.setItem('users', JSON.stringify(users));
  }, [users]);
  
  return {users, onAddUser};
}
