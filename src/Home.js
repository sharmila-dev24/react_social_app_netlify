import { useContext } from 'react'
import {Link} from 'react-router-dom'
import DataContext from './Context/DataContext'
export default function Home(){
    const {searchResults}=useContext(DataContext)
    
    return (
        <>   
              {searchResults&&searchResults.map((items)=>(
                  <Link to={`/home/${items.id}`} key={items.id}  style={{ textDecoration: "none",color:"inherit"}}>
                    <div  className="rounded-3 p-3 my-2" style={{backgroundColor:"aliceblue"}}>
                        <h3>{items.title}</h3>
                        {
                            items.body.length<=25?<p>{items.body}</p>:<p>{items.body.slice(0,25)}...</p>
                        }
                    </div> 
                  </Link>
            ))}
            {!searchResults && <p>There is no posts to display</p>}
      
        </>
    )
}