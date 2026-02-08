import React, { useState } from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import './Tarea.css';

export default function TareaItem({ tarea, id, onEliminar, onToggle, onEditar }) {
    const [isEditing, setIsEditing] = useState(false);
    const [editText, setEditText] = useState(tarea.text);

    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
        isDragging,
    } = useSortable({ id: id });

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
        zIndex: isDragging ? 10 : 1,
        opacity: isDragging ? 0.5 : 1, // Feedback visual cuando hacemos drag
    };

    const handleSave = () => {
        if (editText.trim()) {
            onEditar(id, editText);
            setIsEditing(false);
        }
    };

    if (isEditing) {
        return (
            <li ref={setNodeRef} style={style} className="tarea-item editing">
                <input
                    type="text"
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                    className="tarea-input-edit"
                    autoFocus
                />
                <div className="tarea-actions">
                    <button onClick={handleSave} className="tarea-save-button">
                        💾
                    </button>
                    <button onClick={() => setIsEditing(false)} className="tarea-cancel-button">
                        ❌
                    </button>
                </div>
            </li>
        );
    }

    return (
        <li
            ref={setNodeRef}
            style={style}
            className={`tarea-item ${tarea.completed ? 'completed' : ''}`}
        >
            {/* Gestionamos Drag */}
            <div
                className="tarea-drag-handle"
                {...attributes}
                {...listeners}
            >
                ⋮⋮
            </div>

            <div className="tarea-content" onClick={() => onToggle(id)}>
                <div className={`custom-checkbox ${tarea.completed ? 'checked' : ''}`}>
                    {tarea.completed && "✓"}
                </div>
                <span className="tarea-text">{tarea.text}</span>
            </div>
            <div className="tarea-actions">
                <button onClick={() => setIsEditing(true)} className="tarea-edit-button">
                    ✏️
                </button>
                <button onClick={() => onEliminar(id)} className="tarea-delete-button">
                    Eliminar
                </button>
            </div>
        </li>
    );
}
