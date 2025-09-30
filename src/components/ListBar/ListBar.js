import './ListBar.css'; 
import axios from 'axios';
import { useDispatch, useSelector } from 'react-redux';
import { changeLists, changeSelectedList, changeTasks } from '../../store/actions';

function ListBar()
{
    // Read Data From Redux
    let lists = useSelector((state)=>{
        return state.lists;
    })
    let tasks = useSelector((state)=>{
        return state.tasks;
    })
    let selectedList = useSelector((state)=>{
        return state.selectedList;
    })

    let dispatch = useDispatch();

    // Delete List Function
    function deleteList()
    {
        // Check If Not The Important List
        if(selectedList.id !== "1")
        {
            // Send Delete Request With Id Of Our List
            axios.delete(`http://localhost:3000/lists/${selectedList.id}`)
            .then(()=>{
                // Delete List And Its Tasks From Lists and Tasks Inside Redux
                lists.map((list,index)=>{
                    // Check If The Current List Is Our List
                    if(list.id === selectedList.id)
                    {
                        // Get All Tasks Of Our List
                        let deletedTasks = tasks.filter((task)=>{
                            for(let i = 0 ; i < task.lids.length ; i++)
                            {
                                return task.lids[i] === selectedList.id
                            }
                        })
                        
                        // Get All Other Tasks
                        let updatedTasks = tasks.filter((task)=>{
                            for(let i = 0 ; i < task.lids.length ; i++)
                            {
                                return task.lids[i] !== selectedList.id
                            }
                        })
                        
                        // Change Tasks Inside Redux With All Other Tasks
                        dispatch(changeTasks(updatedTasks));
                        
                        // Delete Tasks Of Our List From db.json
                        deletedTasks.map((task)=>{
                            // Send Delete Request With Id Out Task
                            axios.delete(`http://localhost:3000/tasks/${task.id}`)
                        })
                        
                        // Delete List From Lists Inside Redux
                        lists.splice(index,1);
                        
                        // Change Lists Inside Redux With The New Lists
                        dispatch(changeLists(lists));
                        
                        // Change Selected List Inside Redux With The Previous List
                        dispatch(changeSelectedList(lists[index-1]));
                    }
                })
            })
        }
    }

    // Sort Function
    function sort()
    {
        // Check If Not The Important List
        if(selectedList.id !== "1")
        {
            // Modify Sorted Property Of The Selected List To True
            axios.patch(`http://localhost:3000/lists/${selectedList.id}`,{
                "sorted" : true
            },{
                headers : {
                    "Content-Type" : "application/json"
                }
            }).then((response)=>{
                // Replace The Selected List Inside Lists With The New List
                lists.map((list,index)=>{
                    if(list.id === selectedList.id)
                    {
                        lists = lists.with(index,response.data);
                    }
                })
                // Change Lists Inside The Redux With New Lists
                dispatch(changeLists(lists));
                
                // Change Selected List Inside The Redux With Our Response
                dispatch(changeSelectedList(response.data));
            })
            
            let importantTasks = [];
            let unImportantTasks = [];
            for(let i = 0 ; i < tasks.length ; i++)
            {
                if(tasks[i].important && tasks[i].lids.some((lid)=>{return lid === selectedList.id}))
                {
                    importantTasks.push(tasks[i]);
                }
                else
                {
                    unImportantTasks.push(tasks[i]);
                }
            }
            
            dispatch(changeTasks(importantTasks.concat(unImportantTasks)));
        }
    }

    // JSX
    return (
        <>
            {/* ListBar Structure */}
            <div className='list-bar ms-4 ms-lg-0 d-flex flex-row justify-content-between'>
                {/* List Data */}
                <div className='list-data d-flex text-primary'>
                    <i className='material-icons'>{selectedList.icon}</i>
                    <span className='list-name align-top ms-1'>{selectedList.name}</span>
                    {/* Dropdown Menu */}
                    <div className='dropdown ms-2'>
                        <button className='list-options p-0 border-0 bg-transparent' data-bs-toggle="dropdown">
                            <i className='material-icons'>more_horiz</i>
                        </button>
                        <div className='dropdown-menu'>
                            <h6 className='p-1 text-center'>List Options</h6>
                            <div className='dropdown-divider'></div>
                            <button className='dropdown-item' onClick={deleteList}>
                                <i className='material-icons'>delete</i>
                                <span className='align-top ms-2'>Delete List</span>
                            </button>
                        </div>
                    </div>
                </div>
                {/* List Sort */}
                <div className='list-sort dropdown'>
                    <button className='sort border-0 bg-transparent text-primary' data-bs-toggle="dropdown">
                        <i className='material-icons'>swap_vert</i>
                        <span className='align-top'>Sort</span>
                    </button>
                    <div className='dropdown-menu'>
                        <h6 className='p-1 text-center'>Sort By</h6>
                        <div className='dropdown-divider'></div>
                        <button className='dropdown-item' onClick={sort}>
                            <i className='material-icons'>star</i>
                            <span className='align-top ms-2'>Importance</span>
                        </button>
                    </div>
                </div>
            </div>
        </>
    )
}

export default ListBar;