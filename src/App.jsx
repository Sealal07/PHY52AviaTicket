import React, { useState, useEffect } from 'react'
import TickedCard from './components/TickedCard/TickedCard'
import Search from './components/Search/Search';

function App() {
  const [tickets, setTickets] = useState([]); 
  const [loading, setLodading] = useState(false);
  const [origin, setOrigin] = useState('MOW');
  const [destination, setDestination] = useState('LED');

  useEffect(()=>{
    const fetchData = async () => {
    const proxy = 'https://cors-anywhere.herokuapp.com/';
    const apiUrl = `https://api.travelpayouts.com/v2/prices/latest?origin=${origin}&destination=${destination}&token=c4c4803704e456e75677a1714b230275`;
    const response = await fetch(proxy+apiUrl);
    if (response.ok){
      const data = await response.json();
      if (data.success) {
        let allTickets = data.data;
        setTickets(allTickets);
      }
    }
    }
    fetchData();
  }, [origin, destination])

  return (
    <>
      <label>Откуда</label>
      <Search 
        placeholder='введите город отправления'
        onSelect={setOrigin}
      />
      <label>Куда</label>
      <Search 
      placeholder='введите назначения'
      onSelect={setDestination}
      />

      {
        tickets.map((ticket, index) => (
        <TickedCard key={index} data={ticket} />
        ))
      }
    </>
  )
}

export default App;
