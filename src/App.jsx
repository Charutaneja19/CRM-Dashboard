import { useState , useEffect} from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'



function App() {
  const [isCheckedChild, setIsChekedChild] = useState(false);
  const [isCheckedParent, setIsChekedParent] = useState(false);
  const [ menu , setMenu] = useState('');
  const [ parent , setParent ] = useState('');
  const [ parentList , setParentList ] = useState([]);
  const [ menuObj , setMenuObj ] = useState([]);
  const [ showMenu , setShowMenu] = useState(false);



  function handleChange (event){
    if ( event.target.value == 'child'){
      setIsChekedChild(event.target.checked)
    }else if ( event.target.value == 'parent'){
      setIsChekedParent(event.target.checked)
    }
  }


  function handleSubmit(){
    let parentId = menuObj.length> 0 ? menuObj[menuObj.length -1].id : 0;
    let parentMenu = [];
    if (isCheckedChild){
      parentMenu = menuObj.find(obj => obj.name === parent);

    }

  const newMenuObj = [
      ...menuObj,
      {
      id: parentId+1,
      name: menu,
      active: true, 
      subMenu: parentMenu,
      isChild: isCheckedChild ? true : false
      }

    ];
    setMenuObj(newMenuObj);
    setParentList( newMenuObj.filter(obj=> !obj.isChild));
    setMenu('');
    setIsChekedChild(false);
    setIsChekedParent(false);
  }
  return (
    <>
      Menu: <input type="text" value = {menu} onChange = { (e) => {setMenu(e.target.value)}} ></input> <br/>
      <label className = "form-row">
        <input
          type="checkbox"
          value= 'child'
          checked= {isCheckedChild}
          onChange={handleChange}
        />
        Child
      </label>
      <label className = "form-row">
        < input
          type="checkbox"
          value="parent"
          checked = {isCheckedParent}
          onChange={handleChange}
        />
        Parent
      </label>

      <br/>
     

      { isCheckedChild && (        
        <select 
          className= "dropdown"
          value = {parent}
          onChange = { (e) => {setParent(e.target.value)}}
           >
            {parentList.map((parent) => (
              <option value = {parent.name}>{parent.name}</option>
            ))}
               </select>
            )
}

      <br/>
       <button className = "form-row" onClick = {handleSubmit}>Submit</button> 
       <br/>
       <button onClick = { () => setShowMenu(true)}> Show Menu </button>
       <button onClick = { () => setShowMenu (false)}> Hide Menu </button>

       {  showMenu && (
        <table border='1' className='user-table'>
                            <thead>
                                <tr>
                                    <td>ID</td>
                                    <td>Name</td>
                                    <td>Active</td>
                                    <td>SubMenu</td>
                                    <td>isChild</td>
                                </tr>
                            </thead>
                            <tbody>
                                {
                                    menuObj.map((val, idx) => (
                                        <tr key={idx}>
                                            <td>{val.id}</td>
                                            <td>{val.name}</td>
                                            <td>{val.active ? 'true' : 'false'}</td>
                                            <td>{val.subMenu}</td>
                                            <td>{val.isChild ? 'true' : 'false'}</td>
                                        </tr>
                                    )
                                    )
                                }
                            </tbody>
                        </table>
       )
}
    </>
  )
}

export default App
