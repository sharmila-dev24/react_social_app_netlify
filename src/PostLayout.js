import {Link,Outlet} from 'react-router-dom'
export default function PostLayout(){
    return (
        <>
         <Link to="/postpage/1">Post 1</Link>
         <Link to="/postpage/2">Post 2</Link>
         <Link to="/postpage/3">Post 3</Link>
         <Link to="/postpage/newpost">Posting</Link>
         <Link to="/new">New</Link>
         <Outlet/>
        </>
    )
}