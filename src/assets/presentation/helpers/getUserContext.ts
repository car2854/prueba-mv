import { useContext } from "react"
import { UserContext } from "../../context/userContext"

export const getUserContext = () => {

  const context = useContext(UserContext);

  if (!context){
    throw new Error('Fuera del UserContext');
  }else{
    return context;
  }

}