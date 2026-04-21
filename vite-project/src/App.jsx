import { useState } from 'react';
import './App.css';
import ApiData from './api';

function Anonime() {
  const [AnonimeData, setAnonimeData] = useState(ApiData.data[0]);

  return (
    <div className='Container'>
      <div className='Tittle'>
        <h1>Anonime</h1>
        <span className='HomeSpan'>Home</span>
        <span className='ListAnimeSpan'>List Anime</span>
        <div className='SearchBox'>
          <input type="text" className='SearchFunction'/>
          <p className='Para'>Search for anime or movie</p>
        </div>
      </div>

      <Paragraph />

      <Introduce AnonimeData={AnonimeData} />

      <Release />

      <AnimeGrid setAnonimeData={setAnonimeData} />
    </div>
  );
}

function Paragraph() {
  return (
    <div>
      <h1 className='Explore'>Explore</h1>
      <p className='Prage'>What are you gonna watch today ?</p>
    </div>
  );
}

function Introduce({ AnonimeData }) {
  return (
    <div>
      <img src="/src/assets/spyxfamily.png" alt="" className='SpyxFamily'/>
      <img src="/src/assets/overlay (1).png" alt="" className='Overlay'/>

      <h1 className='WTWY'>{AnonimeData.movieName}</h1>
      <p className='Pragea'>{AnonimeData.description}</p>
    </div>
  )
}

function Release() {
  return (
    <div>
      <h1 className='Release'>New Release</h1>
    </div>
  )
}

function AnimeGrid({ setAnonimeData }) {
  return (
    <div className='AnimeGrid'>
      <div onClick={() => setAnonimeData(ApiData.data[1])}>
        <img src="src/assets/One-piece 1.png" alt="" />
      </div>

      <div onClick={() => setAnonimeData(ApiData.data[2])}>
        <img src="src/assets/Naruto 1.png" alt="" />
      </div>

      <div onClick={() => setAnonimeData(ApiData.data[3])}>
        <img src="src/assets/spy_card 1.png" alt="" />
      </div>

      <div onClick={() => setAnonimeData(ApiData.data[4])}>
        <img src="src/assets/attackontitan 1.png" alt="" />
      </div>

      <div onClick={() => setAnonimeData(ApiData.data[5])}>
        <img src="src/assets/captsu_card 1.png" alt="" />
      </div>

      <div onClick={() => setAnonimeData(ApiData.data[6])}>
        <img src="src/assets/aoashi_card 1.png" alt="" />
      </div>

      <div className='content'>
        <h1 className='One-Piece'>One Piece</h1>
        <h1 className='Boruto'>Boruto Naruto Next Generations</h1>
        <h1 className='SpyFamily'>Spy    x    Family</h1>
        <h1 className='Attack-on-Titan'>Shingeki no Kyojin</h1>
        <h1 className='Captain-Tsubasa'>Captain Tsubasa</h1>
        <h1 className='Aoashi'>Aoashi</h1>
      </div>
    </div>
  );
}

export default Anonime;