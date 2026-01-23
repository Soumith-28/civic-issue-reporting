import React, { createContext, useState, useContext } from 'react';
import { mockIssues as initialIssues } from '../data/mockIssues';

const IssueContext = createContext();

export function IssueProvider({ children }) {
    const [issues, setIssues] = useState(initialIssues);

    // Update the status of a specific issue
    const updateIssueStatus = (id, newStatus) => {
        setIssues(prevIssues =>
            prevIssues.map(issue =>
                issue.id === id ? { ...issue, status: newStatus } : issue
            )
        );
    };

    // Add a new issue (for future use)
    const addIssue = (newIssue) => {
        setIssues(prev => [newIssue, ...prev]);
    };

    return (
        <IssueContext.Provider value={{ issues, updateIssueStatus, addIssue }}>
            {children}
        </IssueContext.Provider>
    );
}

export function useIssues() {
    const context = useContext(IssueContext);
    if (!context) {
        throw new Error('useIssues must be used within an IssueProvider');
    }
    return context;
}
