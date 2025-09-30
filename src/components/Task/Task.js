import './Task.css';
import axios from 'axios';
import * as bootstrap from "bootstrap"
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { changeTasks } from '../../store/actions';

function Task(props)
{
    // Read Data From Redux
    let tasksLoaded = useSelector((state)=>{
        return state.tasksLoaded;
    })
    let tasks = useSelector((state)=>{
        return state.tasks;
    })
    let dispatch = useDispatch();

    // Execute This Function When Component Renders For The First Time and When props.task is Updated
    useEffect(()=>{
        // Select all elements with tooltips
        const tooltipElements = document.querySelectorAll('[data-bs-toggle="tooltip"]');
        
        // Initialize Bootstrap tooltips for all elements
        const tooltips = [...tooltipElements].map(el => new bootstrap.Tooltip(el));
        
        // Add mouseleave event listener to hide tooltips
        tooltipElements.forEach(el => {
            el.addEventListener('click', () => {
                const tooltipInstance = bootstrap.Tooltip.getInstance(el);
                if (tooltipInstance) {
                    tooltipInstance.hide();
                }
            });
        });
    },[props.task]);

    // Delete Task Function
    function deleteTask()
    {
        // Send Delete Request With Id Of Our Task
        axios.delete(`http://localhost:3000/tasks/${props.task.id}`)
        .then(()=>{
            // Get All Tasks Except The Deleted Task
            tasks = tasks.filter((task)=>{
                return task.id !== props.task.id
            })
            
            // Change Tasks Inside Redux With All Tasks Except The Deleted Task
            dispatch(changeTasks(tasks));
        })
    }

    // Mark Important Function
    function markImportant()
    {
        // Check If Task Is Not Important
        if(!props.task.important)
        {
            // Send Patch Request With Update Of Imprtant Of The Task To True
            axios.patch(`http://localhost:3000/tasks/${props.task.id}`,{
                "lids" : [...props.task.lids,"1"],
                "important" : true
            },{
                headers : {
                    "Content-Type" : "application/json"
                }
            }).then((response)=>{
                // Replace Task Inside Tasks Inside Redux With The Updated Task
                tasks.map((task,index)=>{
                    if(task.id === props.task.id)
                    {
                        tasks = tasks.with(index,response.data);
                    }
                })
                dispatch(changeTasks(tasks));
            })
        }
        // If Task Is Important
        else
        {
            // Send Patch Request With Update Of Imprtant Of The Task To False
            axios.patch(`http://localhost:3000/tasks/${props.task.id}`,{
                "lids" : props.task.lids.filter((lid)=>{return lid!=="1"}),
                "important" : false
            },{
                headers : {
                    "Content-Type" : "application/json"
                }
            }).then((response)=>{
                // Replace Task Inside Tasks Inside Redux With The Updated Task
                tasks.map((task,index)=>{
                    if(task.id === props.task.id)
                    {
                        tasks = tasks.with(index,response.data);
                    }
                })
                dispatch(changeTasks(tasks));
            })
        }
    }

    // Complete Task Function
    function markComplete()
    {
        // Check If Tasks Is Not Completed
        if(!props.task.completed)
        {
            // Send Patch Request With Update Of Completed Of The Task To True
            axios.patch(`http://localhost:3000/tasks/${props.task.id}`,{
                "completed" : true
            },{
                headers : {
                    "Content-Type" : "application/json"
                }
            }).then((response)=>{
                // Replace Task Inside Tasks Inside Redux With The Updated Task
                tasks.map((task,index)=>{
                    if(task.id === props.task.id)
                    {
                        tasks = tasks.with(index,response.data);
                    }
                })
                dispatch(changeTasks(tasks));
            })    
        }
        // If Task Is Completed
        else
        {
            // Send Patch Request With Update Of Completed Of The Task To False
            axios.patch(`http://localhost:3000/tasks/${props.task.id}`,{
                "completed" : false
            },{
                headers : {
                    "Content-Type" : "application/json"
                }
            }).then((response)=>{
                // Replace Task Inside Tasks Inside Redux With The Updated Task
                tasks.map((task,index)=>{
                    if(task.id === props.task.id)
                    {
                        tasks = tasks.with(index,response.data);
                    }
                })
                dispatch(changeTasks(tasks));
            })    
        }
    }

    // JSX
    return (
        <>
            {/* Task Structure */}
            <div className='task d-flex justify-content-between align-items-center mb-2 px-3 shadow shadow-sm'>
                {/* Checkbox */}
                <div className='task-checkbox'>
                    <input id={props.task.id} type='checkbox' className='form-check-input' checked={props.task.completed?true:false} onChange={markComplete}/>
                    {/* <label htmlFor={props.task.id}>Label</label> */}
                </div>
                {/* Task Description */}
                <div  className='task-description flex-grow-1'>
                    <label for={props.task.id} className={`btn show-task p-3 border-0 w-100 bg-transparent text-start m-0 ${props.task.completed?'text-decoration-line-through':''}`} >{tasksLoaded&&props.task.description}</label>
                </div>
                {/* Task Functions */}
                <div className='task-functions'>
                    <button className='mark-task p-0 bg-transparent border-0 ms-2' title={props.task.important?'remove importance':'mark task as an important'} data-bs-toggle="tooltip" data-bs-offset="-70,7" onClick={markImportant}>
                        <i className='material-icons align-bottom'>{props.task.important?"star":"star_outline"}</i>
                    </button>
                    <button className='delete-task p-0 bg-transparent border-0 ms-2' title='delete task' data-bs-toggle="tooltip" onClick={deleteTask}>
                        <i className='material-icons align-bottom'>delete_outline</i>
                    </button>
                </div>
            </div>
        </>
    )
}

export default Task;