import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./GamePage.css";

const claimsList = [
    "Early Five",
    "Top Row",
    "Middle Row",
    "Bottom Row",
    "All Corners",
    "Full House",
];

const GamePage = () => {
    const navigate = useNavigate();

    /**
     * calledNumbers → keeps track of all numbers that have been "called" in the game.
     * We initialize it from localStorage (so the state persists if the user refreshes).
     */
    const [calledNumbers, setCalledNumbers] = useState(() => {
        return JSON.parse(localStorage.getItem("calledNumbers")) || [];
    });

    /**
     * score → player's score in the game.
     * Initialized from localStorage for persistence across refresh.
     */
    const [score, setScore] = useState(() => {
        return JSON.parse(localStorage.getItem("score")) || 0;
    });

    /**
     * claimed → stores all the claims the player has made.
     * (For example: "First Line", "Full House", etc.)
     * Initialized from localStorage as well.
     */
    const [claimed, setClaimed] = useState(() => {
        return JSON.parse(localStorage.getItem("claimed")) || [];
    });

    /**
     * showModal → used to control whether a "Game Over" or "Congratulations" modal
     * should appear after all claims are done.
     */
    const [showModal, setShowModal] = useState(false);

    /**
     * Example static ticket (for now).
     * Later this could be dynamically generated or fetched from backend.
     */
    const ticket = [
        [26, 33, 54, 75, 86],
        [7, 13, 23, 43, 60],
        [2, 24, 47, 51, 72],
    ];

    /**
     * useEffect → runs whenever calledNumbers, score, or claimed changes.
     * Purpose: Save the current state to localStorage so it persists across refresh.
     */
    useEffect(() => {
        localStorage.setItem("calledNumbers", JSON.stringify(calledNumbers));
        localStorage.setItem("score", JSON.stringify(score));
        localStorage.setItem("claimed", JSON.stringify(claimed));
    }, [calledNumbers, score, claimed]);

    /**
     * callNumber(num) → adds a number to the "calledNumbers" list if not already present.
     * In a real game, numbers would be generated randomly by the host.
     */
    const callNumber = (num) => {
        if (!calledNumbers.includes(num)) {
            setCalledNumbers([...calledNumbers, num]);
        }
    };

    /**
     * checkClaimCondition(claim) → checks whether a particular claim is valid.
     * Right now this always returns true (placeholder logic).
     * In a real game, you would implement the actual validation here.
     */
    const checkClaimCondition = (claim) => {
        return true; // simulate valid claim
    };

    /**
     * handleClaim(claim) → called when a user tries to claim a win condition (like "Line" or "Full House").
     * 1. If claim is not already taken and is valid → add it to "claimed" list & give +200 score.
     * 2. If all possible claims are taken → show modal to indicate end of game.
     */
    const handleClaim = (claim) => {
        if (!claimed.includes(claim) && checkClaimCondition(claim)) {
            setClaimed([...claimed, claim]);
            setScore(score + 200);
        }

        // if after this claim, all possible claims are completed → show modal
        if (claimed.length + 1 === claimsList.length) {
            setShowModal(true);
        }
    };

    /**
     * goHome() → clears localStorage (reset game state)
     * and navigates the user back to the home page.
     */
    const goHome = () => {
        localStorage.clear();
        navigate("/");
    };
    return (
        <div className="game-page">
            <header className="header">
                <h2>Room: <span className="room-id">C7DB4A</span></h2>
                <button className="leave-btn" onClick={goHome}>Leave Game</button>
            </header>

            <div className="board-ticket">
                {/* Tambola Board */}
                <div className="board">
                    <h3>Tambola Board</h3>
                    <div className="numbers">
                        {Array.from({ length: 90 }, (_, i) => i + 1).map((num) => (
                            <div
                                key={num}
                                className={`num-box ${calledNumbers.includes(num) ? "called" : ""
                                    }`}
                                onClick={() => callNumber(num)}
                            >
                                {num}
                            </div>
                        ))}
                    </div>
                </div>

                {/* Static Ticket */}
                <div className="ticket">
                    <h3>Your Ticket</h3>
                    <table>
                        <tbody>
                            {ticket.map((row, i) => (
                                <tr key={i}>
                                    {row.map((val, j) => (
                                        <td key={j}>{val}</td>
                                    ))}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    {/* Host Controls */}
                    <div className="controls">
                        <button className="start-btn">Start Game</button>

                    </div>
                </div>
            </div>



            {/* Claims */}
            <div className="claims">
                <h3>Claim Here</h3>
                <div className="claim-buttons">
                    {claimsList.map((c, idx) => (
                        <button
                            key={idx}
                            className="claim-btn"
                            onClick={() => handleClaim(c)}
                            disabled={claimed.includes(c)}
                        >
                            {c}
                        </button>
                    ))}
                </div>
            </div>

            {/* Score */}
            <div className="scoreboard">
                <h3>Players</h3>
                <p>Host - Score: {score}</p>
            </div>

            {/* Modal */}
            {showModal && (
                <div className="modal-overlay">
                    <div className="modal">
                        <h2>🎉 Congratulations! 🎉</h2>
                        <p>All claims have been made.</p>
                        <button onClick={goHome}>Go to Homepage</button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default GamePage;

