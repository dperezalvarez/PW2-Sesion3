import React, { useState } from "react";
import {
    DndContext,
    closestCenter,
    KeyboardSensor,
    PointerSensor,
    useSensor,
    useSensors
} from "@dnd-kit/core";
import {
    arrayMove,
    SortableContext,
    sortableKeyboardCoordinates,
    verticalListSortingStrategy
} from "@dnd-kit/sortable";

import TareaForm from "./TareaForm";
import TareaList from "./TareaList";
import "./Tarea.css";

export default function Tarea() {
    const [tareas, setTareas] = useState([]);

    const sensors = useSensors(
        useSensor(PointerSensor),
        useSensor(KeyboardSensor, {
            coordinateGetter: sortableKeyboardCoordinates,
        })
    );

    const agregarTarea = (texto) => {
        const nuevaTarea = {
            id: Date.now().toString(), // Asegura ID único
            text: texto,
            completed: false
        };
        setTareas([...tareas, nuevaTarea]);
    };

    const eliminarTarea = (id) => {
        setTareas(tareas.filter((t) => t.id !== id));
    };

    const toggleTarea = (id) => {
        setTareas(tareas.map(t =>
            t.id === id ? { ...t, completed: !t.completed } : t
        ));
    };

    const editarTarea = (id, newText) => {
        setTareas(tareas.map(t =>
            t.id === id ? { ...t, text: newText } : t
        ));
    };

    const handleDragEnd = (event) => {
        const { active, over } = event;

        if (active.id !== over.id) {
            setTareas((items) => {
                const oldIndex = items.findIndex((item) => item.id === active.id);
                const newIndex = items.findIndex((item) => item.id === over.id);
                return arrayMove(items, oldIndex, newIndex);
            });
        }
    };

    return (
        <div className="tarea-container">
            <h2 className="tarea-title">Mis Tareas</h2>
            <TareaForm onAgregarTarea={agregarTarea} />

            <DndContext
                sensors={sensors}
                collisionDetection={closestCenter}
                onDragEnd={handleDragEnd}
            >
                <SortableContext
                    items={tareas}
                    strategy={verticalListSortingStrategy}
                >
                    <TareaList
                        tareas={tareas}
                        onEliminarTarea={eliminarTarea}
                        onToggleTarea={toggleTarea}
                        onEditarTarea={editarTarea}
                    />
                </SortableContext>
            </DndContext>
        </div>
    );
}
