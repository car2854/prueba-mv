import type { UserModel } from "../../core/models/UserModel"
import { userHook } from "../hooks/userHook";

export const UsersComponent = () => {

  const {users} = userHook();

  return (
    <>
      <h1>Usuarios creados</h1>
      <hr />
      <ul>
        {users.map((u) => (
          <UserComponent key={u.id} user={u} />
        ))}
      </ul>
    </>
  )
}

interface UserProps{
  user: UserModel
}

export const UserComponent = ({user}:UserProps) => {
  return <li>{user.name}</li>
}