/* AEROSYNTH — app shell */
function App(){
  return (
    <>
      <Nav/>
      <Hero/>
      <Ticker/>
      <Features/>
      <MissionControl/>
      <Stats/>
      <Pricing/>
      <Footer/>
    </>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App/>);
