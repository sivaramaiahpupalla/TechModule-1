import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import Header from './Header';
import CardItem from './CardItem'; // renamed from Cards

const FileRoompage = () => {
  const location = useLocation();
  const [cards, setCards] = useState([]);
  const input = location.state?.input || '';

  useEffect(() => {
    const stored = sessionStorage.getItem('carddata');
    if (stored) {
      const parsed = JSON.parse(stored);
      setCards(parsed);
    }
  }, []);

  return (
    <>
      <Header />
      <div style={{ display:'flex',justifyContent:'center',marginTop:'100px' }}>
        <h1>This is FileRoompage</h1>
      </div>

      {input && (
        <div style={{display:'flex',marginLeft:'550px',marginTop:'50px'}}>
          <p>Text From the cards note:{input}</p>
        </div>
      )}

      <div>
        {cards.map((item, index) => (<CardItem key={index} {...item} />))}
      </div>
    </>
  );
};

export default FileRoompage;
