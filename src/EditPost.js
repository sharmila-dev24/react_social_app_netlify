import { useParams } from "react-router-dom"
import {useEffect,useContext} from 'react'
import {DataContext} from './Context/DataContext'

export default function EditPost(){
    const {post,editTitle,setEditTitle,editBody,setEditBody,handleEdit}=useContext(DataContext)
    const id=useParams()
    const get_id=post.find((i)=>(i.id).toString()===id.id)
    useEffect(()=>{
        if(get_id){
            setEditTitle(get_id.title)
            setEditBody(get_id.body)
        }
    },[get_id,setEditBody,setEditTitle])
    return(
        <>
         <form onSubmit={(e)=>e.preventDefault()}  className="form-control p-3">
            <h3>Edit post</h3>

            <div>
                <label htmlFor="editTitle"  className="form-label">Title</label>
                <input type="text" className="form-control" value={editTitle} onChange={(e)=>setEditTitle(e.target.value)}></input>
            </div>

            <div>
                <label htmlFor="editBody" className="form-label">Body</label>
                <textarea type="text" className="form-control" value={editBody} onChange={(e)=>setEditBody(e.target.value)} />
            </div>

            <div className="d-flex justify-content-center">
                <button className="btn btn-success w-50" onClick={()=>handleEdit(id)}>Save Changes</button>
            </div>

         </form> 
        </>
    )
}