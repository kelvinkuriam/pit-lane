import { useState } from "react";

function RosterPanel({drivers,onAddDriver}){
const [nameInput,setNameInput] = useState("");

function handleSubmit(event){
    event.preventDefault();
    const trimmed = nameInput.trim();
    if(trimmed === "") return;
    onAddDriver(trimmed);
    setNameInput("");
}

return(
    <section className = "bg-slate-900 rounded-lg p-4">
        <h2 className="text-lg font-semibold mb-3">Roster</h2>

        <form onSubmit = {handleSubmit} className = "flex gap-2 mb-4">
            <label htmlFor="driver-name" className="sr-only">Driver Name</label>
            <input id="driver-name"
            type="text"
            value={nameInput}
            onChange={(event) => setNameInput(event.target.value)}
            placeholder="Add a driver..."
            className="flex-1 rounded px-3 py-2 bg-slate-800 text-slate-100 placeholder-slate-500"
         />
         <button type ="submit"
          className="bg-emerald-600 hover:bg-emerald-500 px-4 py-2 rounded font-medium"
         >Add</button>
        </form>
{drivers.length === 0?(
    <p className="text-slate-400 text-sm">No drivers on the roster yet- Add your first driver above</p>
):(
    <ul className="space-y-2">
        {drivers.map((driver)=>{
            return (
                <li key={driver.id} className="text-slate-200 px-2 py-1 rounded bg-slate-800/50">
                   {driver.name}
                 </li>
            );
        })}
    </ul>
)}
    </section>
)

}
export default RosterPanel;