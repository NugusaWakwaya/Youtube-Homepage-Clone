import React, { useState, useEffect } from 'react';
import './Header.css';
import youtubeLogo from '../assets/youtube-logo.png'; // Adjust the logo path as needed

const Header = ({ searchTerm, setSearchTerm }) => {
    const [isRecording, setIsRecording] = useState(false);
    const [recognition, setRecognition] = useState(null);

    useEffect(() => {
        const initializeRecognition = () => {
            if (window.SpeechRecognition || window.webkitSpeechRecognition) {
                const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
                const recognitionInstance = new SpeechRecognition();
                recognitionInstance.continuous = false;
                recognitionInstance.interimResults = false;
                recognitionInstance.lang = 'en-US';

                recognitionInstance.onstart = () => {
                    setIsRecording(true);
                };

                recognitionInstance.onend = () => {
                    setIsRecording(false);
                };

                recognitionInstance.onresult = (event) => {
                    const transcript = event.results[0][0].transcript;
                    setSearchTerm(transcript);
                };

                setRecognition(recognitionInstance);
            } else {
                alert('Speech recognition is not supported in this browser.');
            }
        };

        initializeRecognition();
    }, [setSearchTerm]);

    const startRecording = () => {
        if (recognition && !isRecording) {
            recognition.start();
        }
    };

    const handleSearch = () => {
        console.log('Searching for:', searchTerm);
    };

    const clearSearch = () => {
        setSearchTerm('');
    };

    return (
        <header className="header">
            <div className="logo">
                <img src={youtubeLogo} alt="YouTube Logo" className="logo-img" />
                YouTube
            </div>
            <div className="search-container">
                <input
                    type="text"
                    placeholder="Search"
                    className="search-input"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
                <span className="clear-icon" onClick={clearSearch}>
                    X
                </span>
                <span className="material-icons search-icon" onClick={handleSearch}>
                    search
                </span>
            </div>
            <span className="material-icons voice-search" onClick={startRecording}>
                {isRecording ? 'mic_off' : 'mic'}
            </span>
            <div className="user-options">
                <button className="create-button">Create</button>
                <button className="sign-in-button">Sign In</button>
            </div>
        </header>
    );
};

export default Header;