const Stars = ({ rate }) => {
  const roundedRate = Math.round(rate); 
  const stars = [1, 2, 3, 4, 5];

  return (
    <div style={{ display: 'flex', gap: '2px', justifyContent: 'center', margin: '10px 0' }}>
      {stars.map((num) => (
        <span 
          key={num} 
          style={{ color: num <= roundedRate ? '#ff9800' : '#ccc', fontSize: '20px' }}
        >
          ★
        </span>
      ))}
    </div>
  );
};

export default Stars;