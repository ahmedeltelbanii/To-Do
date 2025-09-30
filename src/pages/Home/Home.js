import axios from "axios";
import Sidebar from "../../components/SideBar/SideBar";
import List from "../../components/List/List";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { changeLists, changeListsLoaded, changeSelectedList, changeTasks, changeTasksLoaded } from "../../store/actions";

function Home()
{
    // Read Data From Redux
    let selectedList = useSelector((state)=>{
        return state.selectedList;
    })
    let dispatch = useDispatch();

    // Execute This Function When Component Renders For The First Time
    useEffect(()=>{
        // Read Lists From db.json
        axios.get("http://localhost:3000/lists")
        .then((response)=>{
            // Change Lists Loaded Inside The Redux To True
            dispatch(changeListsLoaded(true));
            
            // Change Lists Inside The Redux With Our Response
            dispatch(changeLists(response.data))
            
            // Change Selected List Inside The Redux With First List In Our Response
            if(Object.keys(selectedList).length === 0)
            {
                dispatch(changeSelectedList(response.data[0]));
            }
        })

        // Read Tasks From db.json
        axios.get("http://localhost:3000/tasks")
        .then((response)=>{
            // Change Tasks Loaded Inside The Redux To True
            dispatch(changeTasksLoaded(true));
            
            // Change Tasks Inside The Redux With Our Response
            dispatch(changeTasks(response.data));
        })
    },[])

    // Execute This Function On Page Reload
    useEffect(()=>{
        let fetchedLists = [];
        // Read Lists From db.json
        axios.get("http://localhost:3000/lists")
        .then((response)=>{
            // Assign Lists Came From Response To Fetched Lists
            fetchedLists = response.data;
            // Iterate Over Fetched Lists
            const allpromises = fetchedLists.map((list,index)=>{
                // Modify Sorted Property Of Each List To False
                return axios.patch(`http://localhost:3000/lists/${list.id}`,{
                    "sorted" : false
                }).then((response)=>{
                    // Modify List In Fetched Lists
                    fetchedLists = fetchedLists.with(index,response.data);
                })
            })
            // Return Accepted Promise If All Promises Accepted
            return Promise.all(allpromises);
        }).then(()=>{
            // Change Lists Inside The Redux With Fetched Lists
            dispatch(changeLists(fetchedLists));
        })
    },[])

    // JSX
    return (
        <>
            {/* Home Structure */}
            <div className='d-flex'>
                <Sidebar />
                <List />
            </div>
        </>
    )
}

export default Home;
