import React from 'react';
import './VideoList.css'; // Ensure you import the CSS file

const VideoList = ({ videos, searchTerm }) => {
    // Filter videos based on the search term
    const filteredVideos = videos.filter(video =>
        video.title.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div>
            <h2>Video List</h2>
            <div className="video-list"> {/* Flex container */}
                {filteredVideos.length > 0 ? (
                    filteredVideos.map(video => (
                        <div key={video.id} className="video-item"> {/* Flex item */}
                            <iframe
                                width="100%" // Responsive design
                                height="200" // Fixed height for iframe
                                src={video.embedUrl}
                                title={video.title}
                                frameBorder="0"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                            ></iframe>
                            <h3>{video.title}</h3> {/* Title under the video */}
                            <p>Channel: {video.channel}</p> {/* Channel name under the title */}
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