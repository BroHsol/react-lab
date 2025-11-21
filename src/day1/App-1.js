import Hello from './day1/Hello';
import Props from './day1/Props';
import Profile from './day1/Profile';
import Ifkakao from './day1/Ifkakao';
import './day1/props.css';

const App = ()=>{
  return (
    // 화면에 보여지는 영역 : JSX
    <>
      <div className="app">
        <h1>리액트 실습</h1>
        <Props user='춘향이' text='첫번째' idx='1'/>
        <Props user='홍길동' text='두번째' idx='2'/>
        <Props user='갑순이' text='세번째' idx='3'/>
      </div>
      <div className="hello">
        <h1>예제1</h1>
        <Hello name='지우' age='20'/>
        <Hello name='민수' age='25'/>
        <Hello name='수현' age='23'/>
      </div>
      <div className="profile">
        <h1>예제2</h1>
        <Profile name='김지우' job='프론트엔드 학습자' idx='1'/>
        <Profile name='박민수' job='퍼블리셔 지망생' idx='2'/>
        <Profile name='소쌤' job='프론트엔드 강사' idx='3'/>
      </div>
      <div className="ifkakao">
        <Ifkakao title='DAY1' txt='AI생태계와 새로워진 카카오톡이 선사하는 일상 혁신' etc='일상의 AI 혁신' idx='1'/>
        <Ifkakao title='DAY2' txt='카나나, Ai Agent, MCP까지 카카오가 만드는 모두를 위한 기술' etc='기술 너머의 가능성' idx='2'/>
        <Ifkakao title='KREW DAY' txt='카카오 크루들이 나누는 인사이트 이야기' etc='가능성을 만드는 사람들' idx='3'/>
      </div>
    </>
  );
};
export default App;