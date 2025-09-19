import React from 'react';
import { useDrop } from 'react-dnd';

const DropZone = ({ onDrop, droppedItems, handleRemoveItem }) => {
  const [{ isOver }, drop] = useDrop(() => ({
    accept: 'item',
    drop: (item) => {
      onDrop(item);
    },
    collect: (monitor) => ({
      isOver: monitor.isOver(),
    }),
  }));

  return (
    <div
      ref={drop}
      style={{
        height: '200px',
        marginTop: '20px',
        padding: '10px',
        border: '1px solid #ccc',
      }}
    >
      {droppedItems.map((item) => (
        <div
          key={item.id}
          style={{
            cursor: 'move',
            borderRadius: '5px',
            border: '1px solid #ccc',
            backgroundColor: 'lightblue',
            padding: '10px',
            margin: '5px',
          }}
          onClick={() => handleRemoveItem(item)}
        >
          {item.name}
          {/* <button onClick={}>Remove</button> */}
        </div>
      ))}
    </div>
  );
};

export default DropZone;
