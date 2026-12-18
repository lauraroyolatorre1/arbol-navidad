
import React from 'react';

function Copa({ magia }) {

    var color = "cuadrado verde";

    if (magia == true) {
        color = "cuadrado amarillo";
    }

    return (
        

        <div>
            <div className="fila">
                <div className={color}></div>
            </div>

            <div className="fila">
                <div className="cuadrado verde"></div>
                <div className="cuadrado verde"></div>
                <div className="cuadrado verde"></div>
            </div>

            <div className="fila">
                <div className="cuadrado verde"></div>
                <div className={color}></div>
                <div className="cuadrado verde"></div>
            </div>

            <div className="fila">
                <div className="cuadrado verde"></div>
                <div className={color}></div>
                <div className="cuadrado verde"></div>
                <div className={color}></div>
                <div className="cuadrado verde"></div>
            </div>

            <div className="fila">
                <div className="cuadrado verde"></div>
                <div className="cuadrado verde"></div>
                <div className={color}></div>
                <div className="cuadrado verde"></div>
                <div className="cuadrado verde"></div>
            </div>

            <div className="fila">
                <div className="cuadrado verde"></div>
                <div className="cuadrado verde"></div>
                <div className="cuadrado verde"></div>
                <div className="cuadrado verde"></div>
                <div className="cuadrado verde"></div>
                <div className="cuadrado verde"></div>
                <div className="cuadrado verde"></div>
            </div>

            <div className="fila">
                <div className={color}></div>
                <div className="cuadrado verde"></div>
                <div className="cuadrado verde"></div>
                <div className={color}></div>
                <div className="cuadrado verde"></div>
                <div className="cuadrado verde"></div>
                <div className={color}></div>
            </div>
        </div>
    );
}

export default Copa;
