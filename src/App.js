import React, { useState } from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Header from './components/Header';
import Sidebar from './components/SideBar';
import VideoList from './components/VideoList';
import History from './components/History'; // New History component
import videos from './data/VideoData'; // Adjust the path as needed

const App = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [history, setHistory] = useState([]);

    const handleSearch = (term) => {
        setSearchTerm(term);
        if (term && !history.includes(term)) {
            setHistory((prevHistory) => [...prevHistory, term]);
        }
    };

    return (
        <Router>
            <div className="app">
                <Header searchTerm={searchTerm} setSearchTerm={handleSearch} />
                <div className="main-content">
                    <Sidebar />
                    <div className="video-content">
                        <Routes>
                            <Route
                                path="/"
                                element={<VideoList videos={videos} searchTerm={searchTerm} />}
                            />
                            <Route
                                path="/history"
                                element={<History history={history} videos={videos} onHistoryClick={setSearchTerm} />}
                            />
                            {/* Add other routes as needed */}
                        </Routes>
                    </div>
                </div>
            </div>
        </Router>
    );
};

export default App;