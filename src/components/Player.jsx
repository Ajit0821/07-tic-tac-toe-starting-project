import { useState } from "react";

export default function({initialName,symbol,isActive,onChangeName}){
  const [playernName,setPlayerName]=useState(initialName);
  const [isEditing,setIsEditing]=useState(false);
function handleOnClick(){
  setIsEditing((editing)=>!editing);
  if(isEditing){
    onChangeName(symbol,playernName)
  }
}
function handleChange(event){
  setPlayerName(event.target.value);
}

let editablePlayerName = <span className="player-name">{playernName}</span>;
if(isEditing){
  editablePlayerName=<input type="text" required value={playernName} onChange={handleChange}/>
}
    return (
         <li className={isActive?'active':undefined}> 
            <span className="player">
            {editablePlayerName}
            <span className="player-symbol">{symbol}</span>
            </span>
            <button onClick={handleOnClick}>{isEditing?'Save':'Edit'}</button>
          </li>);    
}