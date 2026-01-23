// src/components/ui/StatusBadge.jsx
import React from 'react';

export default function StatusBadge({ status }) {
  const statusConfig = {
    Submitted: {
      bg: 'bg-yellow-100',
      text: 'text-yellow-800',
      label: 'Submitted'
    },
    Review: {
      bg: 'bg-blue-100',
      text: 'text-blue-800',
      label: 'In Review'
    },
    Resolved: {
      bg: 'bg-green-100',
      text: 'text-green-800',
      label: 'Resolved'
    }
  };

  const config = statusConfig[status] || statusConfig.Submitted;

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${config.bg} ${config.text}`}
    >
      {config.label}
    </span>
  );
}