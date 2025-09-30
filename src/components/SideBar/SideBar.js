import './SideBar.css';
import axios from "axios";
import ListItem from "../ListItem/ListItem";
import React, { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { changeLists, changeSelectedList } from "../../store/actions";

function Sidebar()
{
    // Read Data From Redux
    let lists = useSelector((state)=>{
        return state.lists;
    })
    let listsLoaded = useSelector((state)=>{
        return state.listsLoaded;
    })
    let dispatch = useDispatch();
    
    // States
    let [isMobile , setIsMobile] = useState(window.innerWidth < 992);

    // Refs
    let inputRef = useRef();
    let sidebarRef = useRef();

    // Execute This Function When Component Renders For The First Time and When window.innerWidth is Updated
    useEffect(()=>{
        // Change isMobile State On Resize Of Window With The Value Of This Condition
        window.onresize = ()=>{
            setIsMobile(window.innerWidth < 992);
        }
    } , [window.innerWidth])
    
    // Toggle Function
    function toggle()
    {
        // Show and Hide SideBar From Large Screens To Above
        if(sidebarRef.current.classList.contains("d-lg-block"))
        {
            sidebarRef.current.classList.remove("d-lg-block");
            document.querySelector(".list-bar").classList.add("ms-lg-4");
        }
        else
        {
            sidebarRef.current.classList.add("d-lg-block");
            document.querySelector(".list-bar").classList.remove("ms-lg-4");
        }
    }

    // Show List Function
    function showList(list)
    {
        // Return The JSX of The ListItem Component
        return (
            <ListItem list={list} key={list.id}/>
        )
    }

    // Create List Function
    function createList()
    {
        // Check If Input Field Is Not Empty
        if(inputRef.current.value !== "")
        {
            // Send Post Request With Our List Data
            axios.post("http://localhost:3000/lists",{
                // Set Id Of The List To The Id Of The Last List + 1
                "id" : String(Number(lists[lists.length-1].id) + 1),
                // Set Name Of The List To The Value Of The Input Field
                "name" : inputRef.current.value,
                "icon" : "list",
                "sorted": false
            },{
                headers : {
                    "Content-Type" : 'application/json'
                }
            })
            .then((response)=>{
                // Change Selected List Inside Redux With Our New List
                dispatch(changeSelectedList(response.data));
                
                // Change Lists Inside Redux With Our Lists Including The New List
                dispatch(changeLists([...lists , response.data]));
                
                // Empty The Input Field
                inputRef.current.value = "";
            })
        }
    }
    
    // JSX
    return (
        <>
            {/* SideBar Structure */}
            <div id="sidebar" className="sidebar-container">
                {/* Toggle Button */}
                {isMobile ?
                    <button className="toggle" data-bs-toggle="offcanvas" data-bs-target="#sidebarcanvas">
                        <i className="material-icons">menu</i>
                    </button> :
                    <button className="toggle" onClick={toggle}>
                        <i className="material-icons">menu</i>
                    </button>
                }
                {/* SideBar Offcanvas */}
                <div ref={sidebarRef} id="sidebarcanvas" className={isMobile ? "sidebar offcanvas offcanvas-start" : "sidebar shadow d-none d-lg-block"}>    
                    {/* Our Lists */}
                    <ul className="list-group list-group-flush">
                        {listsLoaded&&
                            lists.map((list)=>{
                                return (
                                    showList(list)
                                )
                            })
                        }
                    </ul>
                    <div className="divider bg-secondary bg-opacity-25 my-2"></div>
                    {/* Create List */}
                    <div className="list-create input-group py-2 px-3">
                        <button className="input-group-text text-primary" onClick={createList}>
                            <i className="material-icons">add</i>
                        </button>
                        <input ref={inputRef} type="text" placeholder="Create List" className="form-control"/>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Sidebar;