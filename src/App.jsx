import { useState } from "react";
import RosterPanel from "./components/RosterPanel";

function App(){
 const [drivers,setDrivers] = useState([]);
function addDriver(name){
 const newDriver = {id: crypto.randomUUID(),name, stints:[]}

 setDrivers([...drivers,newDriver])

}
return(
  <div className="min-h-screen bg-slate-950 text-slate-100 p-6">
    <h1 className="text-2xl font-bold mb-6">Pit Lane</h1>

    <RosterPanel drivers={drivers} onAddDriver ={addDriver}  />
  </div>
)

}

export default App;