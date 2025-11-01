import React from 'react';
import '../App.css'

const History = ({ history, videos, onHistoryClick }) => {
    // Function to filter videos based on the search term
    const getFilteredVideos = (term) => {
        return videos.filter(video =>
            video.title.toLowerCase().includes(term.toLowerCase()) ||
            video.channel.toLowerCase().includes(term.toLowerCase())
        );
    };

    return (
        <div className='history-component'>
    
            {history.length > 0 ? (
                history.map((term, index) => (
                    <div key={index}>
                        <h3 onClick={() => onHistoryClick(term)} style={{ cursor: 'pointer' }}>
                            {term}
                        </h3>
                        <div className="video-list">
                            {getFilteredVideos(term).map(video => (
                                <div key={video.id} className="video-item">
                                    <iframe
                                        width="100%"
                                        height="200"
                                        src={video.embedUrl}
                                        title={video.title}
                                        frameBorder="0"
                                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                        allowFullScreen
                                    ></iframe>
                                    <div className="video-info">
                                        <h4>{video.title}</h4>
                                        <p>Channel: {video.channel}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                ))
            ) : (
                <p>No search history available.</p>
            )}
        </div>
    );
};

export default History;