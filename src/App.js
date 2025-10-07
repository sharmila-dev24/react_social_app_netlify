
import Header from './Header.js'
import Nav from './Nav.js'
import Home from './Home'
import NewPost from './NewPost'
import PostPage from './PostPage'
import About from './About'
import Missing from './Missing'
import Footer from './Footer'
import EditPost from './EditPost'
import {Routes,Route} from 'react-router-dom'
import { DataProvider } from './Context/DataContext.js'

function App() {
    
    return(
       
        <div className="container">  
          <DataProvider>
          <Header />
          <Nav />
            <Routes>
              <Route path="/home">
                  <Route index element={ <Home/>} />
                  <Route path=":id" element={<PostPage />} />
              </Route>
              <Route path="/edit/:id" element={<EditPost />} />
              <Route path="/post" element={<NewPost />} />

              <Route path='/about' element={<About />} />

               <Route path='*' element={<Missing />}></Route>
           </Routes> 
     
             <Footer />  
           </DataProvider> 
        </div>
    )
}

export default App;
