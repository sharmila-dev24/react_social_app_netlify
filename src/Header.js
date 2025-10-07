import { DataContext } from "./Context/DataContext"
import {useContext} from 'react'

export default function Header(){
    const {heading}=useContext(DataContext)
    return (
        <header className="bg-primary p-3">
            <h1>{heading}</h1>
        </header>
    )
}