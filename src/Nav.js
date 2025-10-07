import { useContext } from 'react'
import './Nav.css'
import {Link} from 'react-router-dom'
import { DataContext } from './Context/DataContext'
export default function Nav(){
    const {search,setSearch}=useContext(DataContext)
    return (
        <div className="bg-secondary">
          <div className="container p-3">
              <div className="row">
                <div className="col-sm-12 col-lg-6">
                    <form onSubmit={(e)=>e.preventDefault()} >
                        <input
                            type="text"
                            placeholder="Search Posts"
                            value={search}
                            onChange={(e)=>setSearch(e.target.value)}
                            className="form-control"
                        />
                    </form>
                </div>

             <div className="col-lg-6 col-md-4 col-sm-12">
                <nav className="d-flex justify-content-between fs-4">
                    <Link to='/home' className="style">Home</Link>
                    <Link to='/post' className="style">Post</Link>
                    <Link to='/about' className="style">About</Link>
                </nav>
             </div>
             </div>
          </div>
        </div>
    )
}