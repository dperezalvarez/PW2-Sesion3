import React, { useState } from 'react';
import './Tarea.css';

export default function TareaForm({ onAgregarTarea }) {
    const [texto, setTexto] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        if (texto.trim() === "") return;
        onAgregarTarea(texto);
        setTexto("");
    };

    return (
        <form onSubmit={handleSubmit} className="tarea-form">
            <input
                type="text"
                className="tarea-input"
                placeholder="Escribe una nueva tarea..."
                value={texto}
                onChange={(e) => setTexto(e.target.value)}
            />
            <button type="submit" className="tarea-button">
                Agregar
            </button>
        </form>
    );
}
