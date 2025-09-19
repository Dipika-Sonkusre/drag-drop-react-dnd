import { useState } from 'react';
import { DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import DragItem from './components/DragItem';
import DropZone from './components/DropZone';

import './App.css';

function App() {
  const [draggableItems, setDraggableItems] = useState([
    { id: 1, name: 'Item 1' },
    { id: 2, name: 'Item 2' },
    { id: 3, name: 'Item 3' },
  ]);

  const [droppedItems, setDroppedItems] = useState([]);

  const handleDrop = (item) => {
    setDroppedItems((prev) => [...prev, item]);
    setDraggableItems((prev) =>
      prev.filter((dragItem) => dragItem.id !== item.id)
    );
  };

  const handleRemoveItem = (item) => {
    setDroppedItems((prev) =>
      prev.filter((dragItem) => dragItem.id !== item.id)
    );
    setDraggableItems((prev) => [...prev, item]);
  };

  return (
    <DndProvider backend={HTML5Backend}>
      <div
        style={{
          border: '1px solid #ccc',
          padding: '20px',
          borderRadius: '5px',
          width: '600px',
          display: 'block',
          margin: '10px auto',
          boxSizing: 'border-box',
        }}
      >
        <h1 style={{ textAlign: 'center' }}>Drag and Drop Example</h1>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '10px',
          }}
        >
          <div
            style={{
              border: '1px solid #ccc',
              padding: '10px',
              borderRadius: '5px',
              width: '50%',
              height: 'auto',
            }}
          >
            <h2>Drag Items</h2>
            {draggableItems.map((item) => (
              <DragItem id={item.id} name={item.name} key={item.id} />
            ))}
          </div>
          <div
            style={{
              border: '1px solid #ccc',
              padding: '10px',
              borderRadius: '5px',
              width: '50%',
              height: 'auto',
            }}
          >
            <h2>Drop Zone</h2>
            <DropZone
              onDrop={handleDrop}
              droppedItems={droppedItems}
              handleRemoveItem={handleRemoveItem}
            />
          </div>
        </div>
      </div>
      {/* </div> */}
    </DndProvider>
  );
}

export default App;
