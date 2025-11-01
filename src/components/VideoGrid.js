import React from 'react';
import VideoCard from './VideoCard';
import './VideoList.css';
import videos from '../data';

const VideoGrid = () => {
    return (
        <div className="video-grid">
            {videos.map(video => (
                <VideoCard key={video.id} video={video} />
            ))}
        </div>
    );
};

export default VideoGrid;