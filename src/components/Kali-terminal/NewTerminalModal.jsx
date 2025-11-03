/**
 * New Terminal Modal
 * 
 * Allows users to enter a name for a new terminal session
 */
import React, { useState } from 'react';
import './NewTerminalModal.css';

const NewTerminalModal = ({ onSubmit, onCancel }) => {
  // State for terminal name input
  const [terminalName, setTerminalName] = useState('');

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    // Pass terminal name to parent component
    onSubmit(terminalName);
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        <div className="modal-header">
          <h2>Enter the terminal name</h2>
        </div>
        
        <div className="modal-body">
          <form onSubmit={handleSubmit}>
            <input
              type="text"
              value={terminalName}
              onChange={(e) => setTerminalName(e.target.value)}
              placeholder="Enter a name for the terminal"
              autoFocus
              className="terminal-name-input"
            />
            
            <div className="modal-footer">
              <button 
                type="button" 
                className="cancel-button"
                onClick={onCancel}
              >
                Cancel
              </button>
              <button 
                type="submit" 
                className="submit-button"
              >
                Create
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default NewTerminalModal;