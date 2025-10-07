import DataContext from "./Context/DataContext"
import {useContext} from 'react'

export default function NewPost(){
  const {title,setTitle,body,setBody,handleSubmit}=useContext(DataContext)
    return (
        <>
          <form onSubmit={(e)=>handleSubmit(e)} className="form-control p-3">
              <div>
                 <label className="label-control" htmlFor="title_label">Title:</label>
                 <input 
                    type="text"
                    className="form-control"
                    value={title}
                    onChange={(e)=>setTitle(e.target.value)}
                  />
              </div>

              <div>
                 <label  className="label-control" htmlFor='body_label'>Body:</label>
                 <textarea 
                    type="text"
                    className="form-control"
                    value={body}
                    onChange={(e)=>setBody(e.target.value)}
                  />
              </div>

              <div className="d-flex justify-content-center">
                <button className="btn btn-success text-white mt-3 p-2 w-50">post</button>
              </div>

          </form>
          
        </>
    )
}