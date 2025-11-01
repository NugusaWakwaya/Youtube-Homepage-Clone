import React from 'react';
import { Link } from 'react-router-dom';
import './SideBar.css';

const Sidebar = () => {
    return (
        <div className="sidebar">
            <ul>
               <li>
                    <Link to="/">Home</Link>
                </li>
                <li>
                    <Link to="/trending">Trending</Link>
                </li>
                <li>
                    <Link to="/subscriptions">Subscriptions</Link>
                </li>
                <li>
                    <Link to="/library">Library</Link>
                </li>
                <li>
                    <Link to="/history">History</Link>
                </li>
            </ul>
        </div>
    );
};

export default Sidebar;