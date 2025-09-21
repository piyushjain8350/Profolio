import React, { useState, useEffect } from 'react';

interface AnimatedAvatarProps {
  isTyping: boolean;
}

export const AnimatedAvatar: React.FC<AnimatedAvatarProps> = ({ isTyping }) => {
  const [text, setText] = useState("Hello! How can I help you?");

  useEffect(() => {
    if (isTyping) {
      setText("Typing...");
    } else {
      setText("Hello! How can I help you?");
    }
  }, [isTyping]);

  return (
    <div className="relative flex flex-col items-center justify-center p-4 bg-gray-800/50 rounded-lg border border-green-700 shadow-neon-green min-h-[300px]">
      <img
        src="/piyush_profile.jpeg"
        alt="Piyush Jain Avatar"
        className="w-32 h-32 md:w-48 md:h-48 rounded-full shadow-lg mb-4 object-cover"
      />
      <div className="text-center text-green-400 text-lg font-mono">
        {isTyping ? (
          <span className="animate-pulse">_</span>
        ) : (
          <span>{text}</span>
        )}
      </div>
      {isTyping && (
        <div className="absolute bottom-4 right-4 text-cyan-400 text-xs font-mono animate-fade-in">
          <span className="animate-bounce inline-block w-2 h-2 bg-cyan-400 rounded-full mr-1"></span>
          <span className="animate-bounce inline-block w-2 h-2 bg-cyan-400 rounded-full mr-1" style={{ animationDelay: '0.1s' }}></span>
          <span className="animate-bounce inline-block w-2 h-2 bg-cyan-400 rounded-full" style={{ animationDelay: '0.2s' }}></span>
        </div>
      )}
    </div>
  );
}; 