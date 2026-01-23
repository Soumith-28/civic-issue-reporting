// src/components/ui/UpvoteButton.jsx
import React, { useState } from 'react';
import { ThumbsUp } from 'lucide-react';

export default function UpvoteButton({ count = 0, isUpvoted = false, onChange }) {
  const [upvoted, setUpvoted] = useState(isUpvoted);
  const [voteCount, setVoteCount] = useState(count);

  const handleUpvote = () => {
    const newUpvoted = !upvoted;
    setUpvoted(newUpvoted);
    setVoteCount(prev => newUpvoted ? prev + 1 : prev - 1);

    // Optional: notify parent component (useful when syncing with backend)
    if (onChange) {
      onChange(newUpvoted, newUpvoted ? count + 1 : count - 1);
    }
  };

  return (
    <button
      onClick={handleUpvote}
      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
        upvoted
          ? 'bg-blue-600 text-white hover:bg-blue-700'
          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
      }`}
      aria-pressed={upvoted}
    >
      <ThumbsUp className={`w-4 h-4 ${upvoted ? 'fill-current' : ''}`} />
      <span>{voteCount}</span>
    </button>
  );
}