import { Outlet } from "react-router";



export default function UsersList(){
    return (
        <>
          <h1>This is The Users List</h1>
          <Outlet></Outlet>
        </>

    )
}