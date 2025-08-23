import React, {useState} from 'react'
import '../index.css'
import SearchBtn from '../assets/Svgs/Frame 1.svg'
const SearchBar = ({setCity}) => {
  const [search, setsearch] = useState ('') ;
   
  const handleChange = () =>{
   if (search){ 
    setCity(search)
    setsearch('')
  }}

  const KeyPressBtn = (event) =>{
    if (event.key === 'Enter'){
      setCity(search)
            setsearch();

    }
  }
  
    

  return (
    <>
    <div class=" justify-center align-center items-center w-full min-h-full flex ">
      <div class=" items-center flex bg-[#006786] w-70 justify-around rounded-xl p-1 top-10 absolute" >


        <input type="text"
        value={search}
        onChange={(e)=>
          setsearch(e.target.value) } 
       onKeyDown={KeyPressBtn}
        placeholder='Search Place' 

        class=" justify-center items-center placeholder-amber-50 p-0.5 rounded-xl  border-b-cyan-50-100" />
  <button><img src={SearchBtn} alt="" onClick={handleChange}  width={"18px"} class="hover:scale-110 cursor-pointer" id='Btn'/></button>
      </div>
  
 

    </div>
    </>
  )
}

export default SearchBar;
