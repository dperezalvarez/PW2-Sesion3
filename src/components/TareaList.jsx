import React from 'react';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import TareaItem from './TareaItem';
import './Tarea.css';

export default function TareaList({ tareas, onEliminarTarea, onToggleTarea, onEditarTarea }) {
    if (tareas.length === 0) {
        return <p className="tarea-empty">No hay tareas pendientes</p>;
    }

    // Los IDs úncicos son las key.

    return (
        <ul className="tarea-list">
            <SortableContext
                items={tareas}
                strategy={verticalListSortingStrategy}
            >
                {tareas.map((tarea) => (
                    <TareaItem
                        key={tarea.id}
                        id={tarea.id}
                        tarea={tarea}
                        onEliminar={onEliminarTarea}
                        onToggle={onToggleTarea}
                        onEditar={onEditarTarea}
                    />
                ))}
            </SortableContext>
        </ul>
    );
}
