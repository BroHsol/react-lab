import Card from './day2/Card';
import './App.css';

const App = ()=>{
  return (
    // 화면에 보여지는 영역 : JSX
    <div className="card-wrap">
      <Card file='day1' />
      <Card file='day2' />
      <Card file='krewday' />
    </div>
  );
};
export default App;