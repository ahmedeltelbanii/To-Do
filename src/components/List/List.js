import './List.css';
import axios from 'axios';
import * as bootstrap from "bootstrap"
import ListBar from '../ListBar/ListBar';
import Task from '../Task/Task';
import { useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { changeLists, changeSelectedList, changeTasks } from '../../store/actions';

function List()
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
    let tasksLoaded = useSelector((state)=>{
        return state.tasksLoaded;
    })
    let dispatch = useDispatch();

    // Refs
    let inputRef = useRef();
    let iconRef = useRef();

    // Execute This Function When Component Renders For The First Time
    useEffect(()=>{
        // Select all elements with tooltips
        const tooltipElements = document.querySelectorAll('[data-bs-toggle="tooltip"]');

        // Initialize Bootstrap tooltips for all elements
        const tooltips = [...tooltipElements].map(el => new bootstrap.Tooltip(el));
    },[]);

    // Show Task Function
    function showTask(task)
    {
        // Return The JSX Of The Task Component
        return (
            <Task task={task} key={task.id}/>
        )
    }

    // Add Task Function
    function addTask()
    {
        // Check If The Input Field Is Not Empty
        if(inputRef.current.value != "")
        {
            // Send Post Request With Out Task Data
            axios.post('http://localhost:3000/tasks',{
                // Set Id Of The Task To The Id Of The Last Task + 1
                "id" : (tasks.length !== 0) ? String(Number(tasks[tasks.length-1].id) + 1) : '1',
                // Set Id Of The List The Task Added in To The Id Of The Selected List
                "lids" : [selectedList.id],
                // Set Description Of The Task Added To Value Of The Input Field
                "description" : inputRef.current.value,
                "completed" : false,
                "important": selectedList.id==="1"?true:false,
            },{
                headers : {
                    "Content-Type" : 'application/json'
                }
            })
            .then((response)=>{
                // Change Tasks Inside Redux With Our Tasks Including The New Task
                dispatch(changeTasks([...tasks,response.data]));
                
                // Empty The Input Field
                inputRef.current.value = "";
            })
        }
    }

    // Reverse Sort Order Function
    function reverseSortOrder() {
        // Change Sort Arrow
        iconRef.current.innerHTML = iconRef.current.innerHTML === "keyboard_arrow_down" 
            ? "keyboard_arrow_up" 
            : "keyboard_arrow_down";
        
        let selectedListTasks = [];
        let otherTasks = [];
        // Iterate Over All Tasks
        for(let i = 0 ; i < tasks.length ; i++)
        {
            // Check If Task Belong To The Selected List
            if(tasks[i].lids.some((lid)=>{return lid === selectedList.id}))
            {
                // Push Task To Selected List Tasks Array
                selectedListTasks.push(tasks[i]);
            }
            // If Task Doesn't Belong To The Selected List
            else
            {
                // Push Task To Other Tasks Array
                otherTasks.push(tasks[i]);
            }
        }
        // Reverse The Order Of The Selected List Tasks
        selectedListTasks.reverse();
        
        // Change Tasks Inside The Redux With Selected List Tasks After Reversing The Sort Order Conactenated With Other Tasks
        dispatch(changeTasks(selectedListTasks.concat(otherTasks)));
    }
    
    // Close Sort Function
    function closeSort()
    {
        // Modify The Sorted Propery Of The Selected List With True
        axios.patch(`http://localhost:3000/lists/${selectedList.id}`,{
            "sorted" : false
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
        
        // Get All Tasks Except Tasks Of Our Selected List
        let otherTasks = [];
        // Iterate Over All Tasks
        for(let i = 0 ; i < tasks.length ; i++)
        {
            // Check If Task Doesn't Belong To Our Selected List
            if(tasks[i].lids.every((lid)=>{return lid !== selectedList.id}))
            {
                // Push Task To Other Tasks Array
                otherTasks.push(tasks[i]);
            }
        }
        
        // Get All Tasks Belong To The Selected List Sorted By Id
        // Iterate Over All Tasks
        for(let i = 0; i < tasks.length ; i++)
        {
            // Iterate Over List Ids Of Each Task
            for(let j = 0 ; j < tasks[i].lids.length ; j++)
            {
                // Check If Current List Id Equal To The Selected List Id
                if(tasks[i].lids[j] === selectedList.id)
                {
                    // Get All Tasks Belong To The Selected List Sorted By Id
                    axios.get(`http://localhost:3000/tasks?lids[${j}]=${selectedList.id}&_sort=id`)
                    .then((response)=>{
                        // Change Tasks Inside The Redux With The Other Tasks Concatenated With Tasks Belong To The Selected List Sorted By Id
                        dispatch(changeTasks(otherTasks.concat(response.data)));
                    })
                    // Exit From The Loop
                    break;
                }    
            }
        }
    }

    // Show Completed Tasks Function
    function showCompletedTasks()
    {
        // Get All Completed Tasks
        let completedTasks = tasks.filter((task)=>{
            return task.completed
        })
        
        // Get All Completed Tasks Of Our List
        let completedTasksForOutList = completedTasks.filter((task)=>{
            if(task.lids.some((lid)=>{
                return lid === selectedList.id;
            }))
            {
                return task
            }
        })
        
        // Check If There Is Completed Tasks
        if(completedTasksForOutList.length !== 0)
        {
            return (
                /* Completed Tasks Accordion Structure */
                <div className='accordion mt-3' id='myaccord'>
                    <div className='accordion-item'>
                        <div className='accordion-header'>
                            <button className='accordion-button ' data-bs-toggle="collapse" data-bs-target="#completed-tasks">
                                <h5>Completed {completedTasksForOutList.length}
                                </h5>
                            </button>
                        </div>
                        <div className='show accordion-collapse' data-bs-parent="#myaccord" id='completed-tasks'>
                            {
                                completedTasksForOutList.map((task)=>{
                                    return (
                                        showTask(task)
                                    )
                                })
                            }
                        </div>
                    </div>
                </div>
            )
        }
    }

    // JSX
    return (
        <>
            {/* List Structure */}
            <div className='list-container flex-grow-1 p-4'>
                <ListBar />
                {/* Add Task */}
                <div className="task-add input-group py-3 px-0">
                    <button className="input-group-text text-primary" onClick={addTask}>
                        <i className="material-icons">add</i>
                    </button>
                    <input ref={inputRef} type="text" placeholder="Add Task" className="form-control"/>
                </div>
                {/* Sorted By Message */}
                {selectedList.sorted&&
                    <div className='sorted-by d-flex justify-content-end align-items-center p-1 fw-medium'>
                        <button className='sort-order bg-transparent border-0 p-0' title='reverse sort order' data-bs-toggle="tooltip" onClick={reverseSortOrder}>
                            <i ref={iconRef} className="material-icons align-top">keyboard_arrow_down</i>
                        </button>
                        <span>Sorted By Importance</span>
                        <button className='close-sort bg-transparent border-0 p-0' onClick={closeSort}>
                            <i className='material-icons align-middle px-1'>close</i>
                        </button>
                    </div>
                }
                {/* Our Tasks */}
                <div className='task-list'>
                    {tasksLoaded&&
                        tasks.map((task)=>{
                            if(task.lids.some((lid)=>{
                                return lid === selectedList.id 
                            })&&!task.completed)
                            {
                                return showTask(task);
                            }
                        })
                    }
                </div>
                {/* Completed Tasks */}
                {tasksLoaded&&
                    showCompletedTasks()
                }
            </div>
        </>
    )
}

export default List;