import React,{useState} from 'react';

const Contact = () =>{

    const initialPrice = 100;

  // State to track the current price
  const [currentPrice, setCurrentPrice] = useState(initialPrice);

  // State to track the total increase from each button
  const [totalFromTen, setTotalFromTen] = useState(0);
  const [totalFromTwenty, setTotalFromTwenty] = useState(0);

  // Function to handle the first button click (+$10)
  const increaseByTen = () => {
    setCurrentPrice(currentPrice + 10);
    setTotalFromTen(totalFromTen + 10);
  };

  // Function to handle the second button click (+$20)
  const increaseByTwenty = () => {
    setCurrentPrice(currentPrice + 20);
    setTotalFromTwenty(totalFromTwenty + 20);
  };

    return(
        <>
      <h1>Current Price: ${currentPrice}</h1>
      <button className='text-red-600' onClick={increaseByTen}>Increase by $10</button><br/>
      <button className='text-red-600' onClick={increaseByTwenty}>Increase by $20</button>
      <p>Total from +$10 button: ${totalFromTen}</p>
      <p>Total from +$20 button: ${totalFromTwenty}</p>
      <p>Total increase from both buttons: ${totalFromTen + totalFromTwenty}</p>
        </>
    );
};

export default Contact;