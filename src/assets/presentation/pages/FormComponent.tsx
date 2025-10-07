import React, { use, useState } from "react";
import type { UserModel } from "../../core/models/UserModel";
import { userHook } from "../hooks/userHook";

export const FormComponent = React.memo(() => {
  
  const {onAddUser} = userHook();

  console.log('Hola');
  

  const [user, setUser] = useState<Pick<UserModel , 'name' | 'isActive'>>({
    isActive: true,
    name: '',
  });

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onAddUser({
      ...user,
      id: Date.now()
    });
    // setUser({
    //   isActive: true,
    //   name: ''
    // });
  }

  const onChange = (e :React.ChangeEvent<HTMLInputElement>) => {
    const {name, type, checked, value} = e.currentTarget;
    setUser({
      ...user,
      [name]: type === 'checkbox' ? checked : value
    });
  }
  
  return (
    <form action="" onSubmit={onSubmit}>
      <input type="text" placeholder="Nombre" value={user.name} name="name" onChange={onChange}/>
      <input type="checkbox" name="isActive" checked={user.isActive} onChange={onChange}/>
      <button>Guardar</button>
    </form>
  );
})