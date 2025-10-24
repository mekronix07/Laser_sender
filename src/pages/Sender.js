import React, { useState, useEffect } from 'react';
import { database } from '../firebase';
import { ref, push, onValue, set, serverTimestamp } from 'firebase/database';

const Sender = () => {
  const [message, setMessage] = useState('');
  const [sentMessages, setSentMessages] = useState([]);
  const [isSending, setIsSending] = useState(false);

  useEffect(() => {
    // Reference to the messages in the database
    const messagesRef = ref(database, 'messages');
    
    // Listen for changes to the messages
    const unsubscribe = onValue(messagesRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        // Convert the object of messages to an array
        const messagesList = Object.keys(data).map(key => ({
          id: key,
          ...data[key]
        }));
        
        // Sort messages by timestamp (newest first)
        messagesList.sort((a, b) => b.timestamp - a.timestamp);
        
        // Update state with the latest messages
        setSentMessages(messagesList);
      } else {
        setSentMessages([]);
      }
    });

    // Cleanup subscription on unmount
    return () => unsubscribe();
  }, []);

  const handleInputChange = (e) => {
    setMessage(e.target.value);
  };

  const sendMessage = async () => {
    if (message.trim() === '') return;
    
    setIsSending(true);
    
    try {
      // Create a reference to the 'messages' collection and the 'currentMessage'
      const messagesRef = ref(database, 'messages');
      const currentMessageRef = ref(database, 'currentMessage');
      
      // Generate a unique ID for the new message
      const newMessageRef = push(messagesRef);
      
      // Create message object with timestamp
      const messageData = {
        text: message,
        timestamp: serverTimestamp(),
        displayTimestamp: new Date().toLocaleString()
      };
      
      // Save the message to the database
      await set(newMessageRef, messageData);
      
      // Update the current message
      await set(currentMessageRef, messageData);
      
      // Clear the input
      setMessage('');
    } catch (error) {
      console.error('Error sending message:', error);
      alert('Failed to send message. Please try again.');
    } finally {
      setIsSending(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !isSending) {
      sendMessage();
    }
  };

  // Format timestamp for display
  const formatTimestamp = (timestamp) => {
    if (!timestamp) return '';
    
    return new Date(timestamp).toLocaleString();
  };

  return (
    <div className="sender-container">
      <h2>Sender Dashboard</h2>
      <p>Type a message to send to the receiver display</p>
      
      <div className="input-container">
        <input
          type="text"
          className="message-input"
          placeholder="Enter your message..."
          value={message}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          disabled={isSending}
        />
        <button 
          className="send-button" 
          onClick={sendMessage}
          disabled={message.trim() === '' || isSending}
        >
          {isSending ? 'Sending...' : 'Send'}
        </button>
      </div>
      
      <div className="message-history">
        <h3>Recently Sent Messages</h3>
        {sentMessages.length === 0 ? (
          <p>No messages sent yet</p>
        ) : (
          sentMessages.map(msg => (
            <div key={msg.id} className="message-item">
              <div className="message-time">
                {msg.displayTimestamp || formatTimestamp(msg.timestamp)}
              </div>
              <div className="message-text">{msg.text}</div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Sender;
