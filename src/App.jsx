import { useState } from "react";

import RosterPanel from "./components/RosterPanel";
import ActiveStint from'./components/ActiveStint';

function App(){
 const [drivers,setDrivers] = useState([]);
 const[activeDriverId,setActiveDriverId]= useState(null);
 const[stintStartTime,setStintStartTime]= useState(null);

 const [rotationIndex,setRotationIndex] = useState(0)
 const[log,setLog] =useState([])

function addDriver(name){
 const newDriver = {id: crypto.randomUUID(),name, stints:[]}

 setDrivers([...drivers,newDriver])

}

function startStint(driverId){
  setActiveDriverId(driverId);
  setStintStartTime(Date.now());

}

function endStint(){
  const driver = drivers.find((d)=>d.id === activeDriverId);
  const durationSeconds = Math.round((Date.now()-stintStartTime)/1000);
  setLog([...log,{id:crypto.randomUUID(),type:"stint",driverName:driver.name,seconds:durationSeconds}])
  setActiveDriverId(null);
  setStintStartTime(null);

  setRotationIndex((i)=>(i+i)%Math.max(drivers.length,1));
  
}
const nextUpDriver= drivers.length>0? drivers[rotationIndex %drivers.length]:null;
return(
  <div className="min-h-screen bg-slate-950 text-slate-100 p-6">
    <h1 className="text-2xl font-bold mb-6">Pit Lane</h1>

    <RosterPanel drivers={drivers} onAddDriver ={addDriver}  />
    <ActiveStint 
    drivers ={drivers}
    activeDriverId = {activeDriverId}
    stintStartTime = {stintStartTime}
    onStartStint = {startStint}
    onEndStint = {endStint}
    nextUpDriver = {nextUpDriver}
    
    
    />
  </div>
)

}

export default App;