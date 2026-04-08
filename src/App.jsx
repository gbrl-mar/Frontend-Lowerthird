import Overlay from "./pages/Overlay"
import Dashboard from "./pages/Dashboard"
import "./index.css"
export default function App(){

const path = window.location.pathname

if(path === "/dashboard") return <Dashboard/>

return <Overlay/>

}