import { useEffect } from 'react';
import './NavBar.css';

function NavBar()
{
    // Excute This Function On Page Reload
    useEffect(()=>{
        if(window.localStorage.getItem("theme") === "light")
        {
            lightMode();
        }
        else
        {
            darkMode();
        }
    },[])

    // Dark Mode Function
    function darkMode()
    {
        document.documentElement.setAttribute("data-bs-theme","dark");
        window.localStorage.setItem("theme","dark");
    }

    // Light Mode Function
    function lightMode()
    {
        document.documentElement.setAttribute("data-bs-theme","light");
        window.localStorage.setItem("theme","light");
    }

    // JSX
    return(
        <>
            {/* NavBar Structure */}
            <div className="navbar px-3 border-bottom">
                {/* NavBar Brand */}
                <div className="navbar-brand">
                    <a href="#" className="text-decoration-none text-primary">
                        <svg className="brand-logo" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="24px" height="24px">
                            <path fill="#185abd" d="M24.48,29.316l-9.505,9.505L1.588,25.434c-0.784-0.784-0.784-2.054,0-2.838l6.667-6.667	c0.784-0.784,2.054-0.784,2.838,0L24.48,29.316z"/><linearGradient id="5qKAcydctVb3hkGT27jhwa" x1="14.572" x2="43.188" y1="38.199" y2="9.583" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#4191fd"/><stop offset="1" stop-color="#55acfd"/></linearGradient><path fill="url(#5qKAcydctVb3hkGT27jhwa)" d="M17.797,41.642l-6.667-6.667c-0.784-0.784-0.784-2.054,0-2.838L36.907,6.358	c0.784-0.784,2.054-0.784,2.838,0l6.667,6.667c0.784,0.784,0.784,2.054,0,2.838L20.634,41.642	C19.851,42.425,18.58,42.425,17.797,41.642z"/>
                        </svg>
                        <span className="brand-name fs-6 fw-semibold align-bottom ps-2">To Do</span>
                    </a>
                </div>
                {/* NavBar Settings */}
                <div className="navbar-settings dropdown">
                    <button className="p-0 bg-transparent border-0 ms-2" data-bs-toggle="dropdown" style={{lineHeight : "28px"}}>
                        <i className="material-icons align-bottom">settings</i>
                    </button>
                    <div className='dropdown-menu'>
                        <h6 className='p-1 text-center'>Appearance</h6>
                        <div className='dropdown-divider'></div>
                        <button className='dropdown-item' onClick={darkMode}>
                            <i className='material-icons'>dark_mode</i>
                            <span className='align-top ms-2'>Dark Theme</span>
                        </button>
                        <button className='dropdown-item' onClick={lightMode}>
                            <i className='material-icons'>light_mode</i>
                            <span className='align-top ms-2'>Light Theme</span>
                        </button>
                    </div>
                </div>
            </div>
        </>
    )
}

export default NavBar;