// Change Lists Action
export function changeLists(payload)
{
    return (
        {
            type : "CHANGE_LISTS",
            payload : payload
        }
    )
}

// Change Selected List Action
export function changeSelectedList(payload)
{
    return (
        {
            type : "CHANGE_SELECTED_LIST",
            payload : payload
        }
    )
}

// Change Tasks Action
export function changeTasks(payload)
{
    return (
        {
            type : "CHANGE_TASKS",
            payload : payload
        }
    )
}

// Change Lists Loaded Action
export function changeListsLoaded(payload)
{
    return (
        {
            type : "CHANGE_LISTS_LOADED",
            payload : payload
        }
    )
}

// Change Tasks Loaded Action
export function changeTasksLoaded(payload)
{
    return (
        {
            type : "CHANGE_TASKS_LOADED",
            payload : payload
        }
    )
}
