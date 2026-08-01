import DifficultySelect from "./DifficultySelect"
import GetButton from "./GetButton"
import UserList from "./UserList"
function NodeForm(){
    return(
    <div className="node-form">
    {/* 
        <input type="text" placeholder="name"/>
    
        <input type="number" placeholder="age"/>
    
        <button>create</button>

        <input type="text"/>
    
        <input type="number"/>
    
        <button>Save changes</button>
    */}
    
    <UserList/>
    </div>
    )
}

export default NodeForm