import { Navigate } from "react-router-dom";

const ProtectRoute = ({children}) => {

  const token = localStorage.getItem("token");
  if(!token){
   return <Navigate to="/signup" replace/>
  }
  return children
}

export default ProtectRoute
