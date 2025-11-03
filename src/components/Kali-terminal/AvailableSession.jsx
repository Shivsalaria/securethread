// /**
//  * Available Session Component
//  * 
//  * Displays a list of available terminal sessions for the user to connect to
//  */
// import React, { useEffect, useState } from 'react';
// import socketService from '../services/socketService';
// import './AvailableSession.css';

// const AvailableSession = ({ onConnect, onCancel }) => {
//   // State for sessions list
//   const [sessions, setSessions] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     // Request available sessions from the server
//     socketService.getSessions();
    
//     // Set up event listener for available sessions response
//     const handleAvailableSessions = (sessionsList) => {
//       setSessions(sessionsList);
//       setLoading(false);
//     };
    
//     // Register the event listener
//     socketService.socket.on('available_sessions', handleAvailableSessions);
    
//     // Clean up the event listener when component unmounts
//     return () => {
//       socketService.socket.off('available_sessions', handleAvailableSessions);
//     };
//   }, []);

//   // Format date for display
//   const formatDate = (dateString) => {
//     const date = new Date(dateString);
//     return date.toLocaleString();
//   };

//   // Handle connect button click
//   const handleConnect = (sessionId) => {
//     onConnect(sessionId);
//   };

//   return (
//     <div className="available-sessions-container">
//       <div className="available-sessions-header">
//         <h2>Available Sessions</h2>
//       </div>
      
//       <div className="available-sessions-content">
//         {loading ? (
//           <div className="loading-message">Loading sessions...</div>
//         ) : sessions.length === 0 ? (
//           <div className="no-sessions-message">No available sessions</div>
//         ) : (
//           <div className="sessions-list">
//             {sessions.map((session) => (
//               <div key={session.sessionId} className="session-item">
//                 <div className="session-info">
//                   <div className="session-name">
//                     session: "{session.name}"
//                   </div>
//                   <div className="session-activity">
//                     last activity: {formatDate(session.lastActivity)}
//                   </div>
//                 </div>
//                 <button 
//                   className="connect-button"
//                   onClick={() => handleConnect(session.sessionId)}
//                 >
//                   connect
//                 </button>
//               </div>
//             ))}
//           </div>
//         )}
//       </div>
      
//       <div className="available-sessions-footer">
//         <button className="cancel-button" onClick={onCancel}>
//           Cancel
//         </button>
//       </div>
//     </div>
//   );
// };

// export default AvailableSession;


//================================================================================================

/**
 * Available Session Component
 * 
 * Displays a list of available terminal sessions for the user to connect to
 * Also allows deletion of sessions
 */
import React, { useEffect, useState } from 'react';
import socketService from '../../services/socketService';
import './AvailableSession.css';

const AvailableSession = ({ onConnect, onCancel, onDelete }) => {
  // State for sessions list and delete confirmation
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sessionToDelete, setSessionToDelete] = useState(null);

  useEffect(() => {
    // Request available sessions from the server
    socketService.getSessions();
    
    // Set up event listener for available sessions response
    const handleAvailableSessions = (sessionsList) => {
      setSessions(sessionsList);
      setLoading(false);
    };
    
    // Register the event listener
    socketService.socket.on('available_sessions', handleAvailableSessions);
    
    // Clean up the event listener when component unmounts
    return () => {
      socketService.socket.off('available_sessions', handleAvailableSessions);
    };
  }, []);

  // Format date for display
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleString();
  };

  // Handle connect button click
  const handleConnect = (sessionId) => {
    onConnect(sessionId);
  };
  
  // Handle delete button click - show confirmation dialog
  const handleDeleteClick = (sessionId) => {
    setSessionToDelete(sessionId);
  };
  
  // Confirm deletion
  const confirmDelete = () => {
    if (sessionToDelete) {
      onDelete(sessionToDelete);
      setSessionToDelete(null);
    }
  };
  
  // Cancel deletion
  const cancelDelete = () => {
    setSessionToDelete(null);
  };

  return (
    <div className="available-sessions-container">
      <div className="available-sessions-header">
        <h2>Available Sessions</h2>
      </div>
      
      <div className="available-sessions-content">
        {loading ? (
          <div className="loading-message">Loading sessions...</div>
        ) : sessions.length === 0 ? (
          <div className="no-sessions-message">No available sessions</div>
        ) : (
          <div className="sessions-list">
            {sessions.map((session) => (
              <div key={session.sessionId} className="session-item">
                <div className="session-info">
                  <div className="session-name">
                    session: "{session.name}"
                  </div>
                  <div className="session-activity">
                    last activity: {formatDate(session.lastActivity)}
                  </div>
                </div>
                <div className="session-actions">
                  <button 
                    className="delete-button"
                    onClick={() => handleDeleteClick(session.sessionId)}
                  >
                    delete
                  </button>
                  <button 
                    className="connect-button"
                    onClick={() => handleConnect(session.sessionId)}
                  >
                    connect
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      
      <div className="available-sessions-footer">
        <button className="cancel-button" onClick={onCancel}>
          Cancel
        </button>
      </div>
      
      {/* Delete Confirmation Dialog */}
      {sessionToDelete && (
        <div className="delete-confirmation-overlay">
          <div className="delete-confirmation">
            <div className="delete-confirmation-message">
              Are you sure you want to delete this session?
              <br />
              This action cannot be undone.
            </div>
            <div className="delete-confirmation-buttons">
              <button 
                className="delete-cancel-button"
                onClick={cancelDelete}
              >
                Cancel
              </button>
              <button 
                className="delete-confirm-button"
                onClick={confirmDelete}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AvailableSession;