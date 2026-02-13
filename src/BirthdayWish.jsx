import { useState, useRef } from "react";

export default function BirthdayWish({ name }) {
  const [showModal, setShowModal] = useState(false);
  const btnRef = useRef(null);

  const moveButton = () => {
    const btn = btnRef.current;
    if (!btn) return;

    const padding = 20; // distance from screen edge

    const btnWidth = btn.offsetWidth;
    const btnHeight = btn.offsetHeight;

    const maxX = window.innerWidth - btnWidth - padding;
    const maxY = window.innerHeight - btnHeight - padding;

    const current = btn.getBoundingClientRect();

    // move only small distance from current position
    const moveRange = 120;

    let newX =
      current.left +
      (Math.random() * moveRange - moveRange);

    let newY =
      current.top +
      (Math.random() * moveRange - moveRange );
    // keep inside screen
    newX = Math.max(padding, Math.min(maxX, newX));
    newY = Math.max(padding, Math.min(maxY, newY));

    btn.style.left = `${newX}px`;
    btn.style.top = `${newY}px`;
  };

  return (
    <div className="wish-screen">
      <div className="confetti"></div>
      <div className="hearts"></div>

      <h1 className="wish-text">
        Happy Belated Birthday, JINNI 🎉
        <br />
        <span>Lets just say i am bad with dates, sorry </span>
      </h1>

      <div className="buttons">
        <button className="good" onClick={() => setShowModal(true)}>
          Thank You 💖
        </button>

        <button
          ref={btnRef}
          className="bad"
          onMouseEnter={moveButton}
          onTouchStart={moveButton}
          title="Nope. Not happening."
        >
        jaa na yaar 😒
        </button>
      </div>

      {showModal && (
        <div className="modal">
          <div className="modal-box">
            You’re the best for forgiving me 🥺💗,
            Party de chal ab.....
            <button onClick={() => setShowModal(false)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
}
