// src/components/ui/IssueCard.jsx
import React from 'react';
import { MapPin, Calendar, User } from 'lucide-react';
import StatusBadge from './StatusBadge';
import UpvoteButton from './UpvoteButton';

export default function IssueCard({ issue }) {
  const {
    title,
    description,
    category,
    status,
    upvotes,
    location,
    createdAt,
    author,
    isUpvoted
  } = issue;

  const categoryColors = {
    Infrastructure: 'bg-orange-100 text-orange-800',
    Safety: 'bg-red-100 text-red-800',
    Environment: 'bg-green-100 text-green-800',
    Transportation: 'bg-purple-100 text-purple-800',
    Healthcare: 'bg-pink-100 text-pink-800',
    Education: 'bg-indigo-100 text-indigo-800',
    Other: 'bg-gray-100 text-gray-800'
  };

  const categoryColor = categoryColors[category] || categoryColors.Other;

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-5 hover:shadow-md transition-shadow">
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <StatusBadge status={status} />
        <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${categoryColor}`}>
          {category}
        </span>
      </div>

      {/* Title & Description */}
      <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
        {title}
      </h3>
      <p className="text-sm text-gray-600 mb-4 line-clamp-3">
        {description}
      </p>

      {/* Meta */}
      <div className="flex flex-wrap items-center gap-4 text-xs text-gray-500 mb-4">
        {location && (
          <div className="flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5" />
            <span>{location}</span>
          </div>
        )}
        {createdAt && (
          <div className="flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5" />
            <span>{createdAt}</span>
          </div>
        )}
        {author && (
          <div className="flex items-center gap-1">
            <User className="w-3.5 h-3.5" />
            <span>{author}</span>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between pt-3 border-t border-gray-100">
        <UpvoteButton count={upvotes} isUpvoted={isUpvoted} />
        <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">
          View Details →
        </button>
      </div>
    </div>
  );
}