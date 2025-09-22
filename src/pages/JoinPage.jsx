import React, { useState, useEffect, use } from "react";
import { useNavigate } from 'react-router-dom';
import Navbar from "../components/Navbar";
import "./JoinPage.css";

const rules = [
  { title: "Rule 1", desc: "Each player gets a unique ticket with random numbers." },
  { title: "Rule 2", desc: "Numbers are called out randomly by the host." },
  { title: "Rule 3", desc: "Players mark numbers on their tickets as they are called." },
  { title: "Rule 4", desc: "The first player to complete a line shouts 'Line'." },
  { title: "Rule 5", desc: "The first player to complete the full ticket shouts 'Tambola'." },
  { title: "Rule 6", desc: "Multiple winners for the same pattern are allowed." },
];

const JoinPage = () => {
  const [room, setRoom] = useState(0);
  const [playerCount, setPlayerCount] = useState(0);
  const [emptyField, setEmptyField] = useState(false);
  const [invalidField, setInvalidField] = useState(false);

  const createRoom = () => {
    setRoom(1);
  };

  const cancelRoom = () => {
    setRoom(0);
  };

  const navigatetoGame = () => {
    console.log("navigating to game page");


    if (playerCount == 0) {
      console.log("field is empty");
      setEmptyField(true);
    }
    else if (playerCount < 3 || playerCount > 5) {
      console.log("invalid player count");
      setInvalidField(true);
    }
    else {
      navigate('/game');
    }
  }

  const navigate = useNavigate();


  useEffect(() => {
    console.log(playerCount);
  }, [playerCount])


  return (
    <div className="join-page">
      <Navbar />
      <div className="join-container">
        <div className="join-card">
          <h2>Welcome to Tambola!</h2>
          <div className="buttons">
            <button className="room-btn" onClick={createRoom}>
              Create Room
            </button>
            <button className="room-btn">Join Room</button>
          </div>
          <div className="rules">
            <h3>Game Rules</h3>
            <ul>
              {rules.map((rule, index) => (
                <li key={index}>
                  <strong>{rule.title}:</strong> {rule.desc}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {room === 1 && (
        <div className="modal-overlay">
          <div className="roomModel">
            <label>Player Count:</label>
            <input type="number" min="3" max="5" placeholder="Min: 3, Max: 5" value={playerCount} onChange={(e) => { setEmptyField(false); setInvalidField(false); setPlayerCount(e.target.value) }} />
            {emptyField && <p style={{ color: 'red' }} className="error">Field cannot be empty</p>}
            {invalidField && <p style={{ color: 'red' }} className="error">Invalid player count</p>}
            <div className="modal-buttons">
              <button className="createBtn" onClick={() => {navigatetoGame()}}>Create</button>
              <button className="cancelBtn" onClick={cancelRoom}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default JoinPage;

