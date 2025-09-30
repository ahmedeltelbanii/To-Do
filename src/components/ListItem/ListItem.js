import './ListItem.css';
import { useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { changeSelectedList } from '../../store/actions';

function ListItem(props)
{
    // Read Data From Redux
    let selectedList = useSelector((state)=>{
        return state.selectedList;
    })
    let dispatch = useDispatch();
    
    // Refs
    let listItemRef = useRef();
    
    // Select List Function
    function selectList()
    {
        // Change Selected List Inside Redux With The Selected List
        dispatch(changeSelectedList(props.list));
        
        // Add Active Class To The Selected List
        listItemRef.current.classList.add('active');
        
        // Remove Active Class From Other Lists
        for(let listItem of listItemRef.current.parentElement.children)
        {
            if(!(listItem.isEqualNode(listItemRef.current)))
            {
                listItem.classList.remove('active');
            }
        }
    }

    // JSX
    return (
        <>
            {/* List Item Structure */}
            <li ref={listItemRef} className={`list-group-item list-group-item-action border-0 ${props.list.id===selectedList.id&&'active'}`} onClick={selectList}>
                <i className="material-icons">{props.list.icon}</i>
                <span className='list-name align-top ms-2'>{props.list.name}</span>
            </li>
        </>
    )
}

export default ListItem;
