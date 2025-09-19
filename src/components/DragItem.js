import React from 'react';
import { useDrag } from 'react-dnd';

const DragItem = ({ id, name }) => {
  const [{ isDragging }, drag] = useDrag(() => ({
    type: 'item',
    item: { id, name },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  }));

  return (
    <div
      ref={drag}
      style={{
        opacity: isDragging ? 0.5 : 1,
        cursor: 'move',
        borderRadius: '5px',
        border: '1px solid #ccc',
        backgroundColor: 'lightblue',
        padding: '10px',
        margin: '5px',
      }}
    >
      {name}
    </div>
  );
};

export default DragItem;
