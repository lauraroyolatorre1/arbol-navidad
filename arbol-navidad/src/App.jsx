
import React, { useState } from 'react';

import Base from './components/Base';
import Tronco from './components/Tronco';
import Copa from './components/Copa';

import './App.css';

function App() {

    const [magia, setMagia] = useState(false);

    return (

       
        <div className="contenedor">

            <h1>Feliz Navidad</h1>

            <Copa magia={magia} />

            <Tronco />

            <Base />

            <button onClick={() => setMagia(!magia)}>
                MAGIA
            </button>

        </div>
    );
}

export default App;
