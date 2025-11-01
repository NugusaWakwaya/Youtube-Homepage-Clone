import React from 'react';
import './VideoList.css'; // Ensure you import the CSS file

const VideoList = ({ videos, searchTerm }) => {
    // Filter videos based on the search term in both title and channel
    const filteredVideos = videos.filter(video =>
        video.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        video.channel.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div>
            <div className="video-list">
                {filteredVideos.length > 0 ? (
                    filteredVideos.map(video => (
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
                                <h3>{video.title}</h3>
                                <p>Channel: {video.channel}</p>
                            </div>
                        </div>
                    ))
                ) : (
                    <p>No videos found.</p>
                )}
            </div>
        </div>
    );
};

export default VideoList;