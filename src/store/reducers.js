import Initial_state from "./state";

// Reducer Function To Apply Our Actions On State
function reducer(state = Initial_state , action)
{
    switch (action.type) {
        case "CHANGE_LISTS":
            state = {
                ...state,
                lists : action.payload
            }
            return state;
        case "CHANGE_SELECTED_LIST":
            state = {
                ...state,
                selectedList : action.payload,
            }
            return state;
        case "CHANGE_TASKS":
            state = {
                ...state,
                tasks : action.payload
            }
            return state;
        case "CHANGE_LISTS_LOADED":
            state = {
                ...state,
                listsLoaded : action.payload
            }
            return state;
        case "CHANGE_TASKS_LOADED":
            state = {
                ...state,
                tasksLoaded : action.payload
            }
            return state;
        default:
            return state;
    }
}

export default reducer;