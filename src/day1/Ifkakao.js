const Ifkakao = ({title,txt,etc,idx})=>{
  return (
    <div className='ifkakao-card'>
      <div className='card-img'>
        <img src={`./images/img-0${idx}.png`} alt={`이미지${idx}`}/>
        <h2>{title}</h2>
      </div>
      <div>
        <p>{txt}</p>
        <p>{etc}</p>
      </div>
    </div>
  );
};
export default Ifkakao;