import React, { useState } from 'react';

interface Block {
  id: string;
  type: 'move' | 'turn' | 'repeat';
  value: number;
}

const BlockEditor: React.FC = () => {
  const [blocks, setBlocks] = useState<Block[]>([]);
  const [output, setOutput] = useState<string[]>([]);

  const addBlock = (type: Block['type']) => {
    const newBlock: Block = {
      id: Math.random().toString(36).substr(2, 9),
      type,
      value: type === 'repeat' ? 2 : 1,
    };
    setBlocks([...blocks, newBlock]);
  };

  const updateBlockValue = (id: string, value: number) => {
    setBlocks(blocks.map(block =>
      block.id === id ? { ...block, value } : block
    ));
  };

  const removeBlock = (id: string) => {
    setBlocks(blocks.filter(block => block.id !== id));
  };

  const runProgram = () => {
    const results: string[] = [];
    blocks.forEach(block => {
      if (block.type === 'move') {
        results.push(`Move forward ${block.value} steps`);
      } else if (block.type === 'turn') {
        results.push(`Turn right ${block.value * 90} degrees`);
      } else if (block.type === 'repeat') {
        results.push(`Repeat next action ${block.value} times`);
      }
    });
    setOutput(results);
  };

  return (
    <div style={styles.container}>
      <div style={styles.editorCard}>
        <h1 style={styles.title}>Block Coding</h1>
        
        <div style={styles.toolbar}>
          <button
            style={styles.toolbarButton}
            onClick={() => addBlock('move')}
          >
            Add Move Block
          </button>
          <button
            style={styles.toolbarButton}
            onClick={() => addBlock('turn')}
          >
            Add Turn Block
          </button>
          <button
            style={styles.toolbarButton}
            onClick={() => addBlock('repeat')}
          >
            Add Repeat Block
          </button>
        </div>

        <div style={styles.blockContainer}>
          {blocks.map(block => (
            <div key={block.id} style={styles.block}>
              <span style={styles.blockType}>{block.type}</span>
              <label style={styles.inputLabel}>
                <span style={styles.visuallyHidden}>
                  {block.type === 'move' ? 'Steps' : block.type === 'turn' ? 'Turns' : 'Repetitions'}
                </span>
                <input
                  type="number"
                  min="1"
                  max={block.type === 'repeat' ? 10 : 4}
                  value={block.value}
                  onChange={(e) => updateBlockValue(block.id, parseInt(e.target.value) || 1)}
                  style={styles.blockInput}
                  aria-label={`${block.type} value`}
                />
              </label>
              <button
                onClick={() => removeBlock(block.id)}
                style={styles.removeButton}
                aria-label={`Remove ${block.type} block`}
              >
                ×
              </button>
            </div>
          ))}
        </div>

        <button
          style={styles.runButton}
          onClick={runProgram}
          disabled={blocks.length === 0}
        >
          Run Program
        </button>

        {output.length > 0 && (
          <div style={styles.output}>
            <h3 style={styles.outputTitle}>Output:</h3>
            {output.map((line, index) => (
              <p key={index} style={styles.outputLine}>{line}</p>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

const styles = {
  container: {
    padding: '40px 20px',
    maxWidth: '800px',
    margin: '0 auto',
  } as React.CSSProperties,
  editorCard: {
    backgroundColor: '#ffffff',
    borderRadius: '12px',
    padding: '32px',
    boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
  } as React.CSSProperties,
  title: {
    fontSize: '32px',
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: '32px',
    textAlign: 'center',
  } as React.CSSProperties,
  toolbar: {
    display: 'flex',
    gap: '12px',
    marginBottom: '24px',
  } as React.CSSProperties,
  toolbarButton: {
    padding: '12px 20px',
    fontSize: '16px',
    backgroundColor: '#007AFF',
    color: '#ffffff',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    transition: 'background-color 0.2s ease-in-out',
  } as React.CSSProperties,
  blockContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
    marginBottom: '24px',
  } as React.CSSProperties,
  block: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '12px',
    backgroundColor: '#f8f9fa',
    borderRadius: '8px',
  } as React.CSSProperties,
  blockType: {
    fontSize: '16px',
    fontWeight: 'bold',
    color: '#333333',
    textTransform: 'capitalize',
    width: '80px',
  } as React.CSSProperties,
  inputLabel: {
    display: 'flex',
    alignItems: 'center',
  } as React.CSSProperties,
  visuallyHidden: {
    position: 'absolute',
    width: '1px',
    height: '1px',
    padding: '0',
    margin: '-1px',
    overflow: 'hidden',
    clip: 'rect(0, 0, 0, 0)',
    whiteSpace: 'nowrap',
    border: '0',
  } as React.CSSProperties,
  blockInput: {
    width: '60px',
    padding: '8px',
    fontSize: '16px',
    border: '2px solid #e9ecef',
    borderRadius: '4px',
  } as React.CSSProperties,
  removeButton: {
    padding: '4px 12px',
    fontSize: '20px',
    backgroundColor: '#f44336',
    color: '#ffffff',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    marginLeft: 'auto',
  } as React.CSSProperties,
  runButton: {
    width: '100%',
    padding: '16px',
    fontSize: '18px',
    backgroundColor: '#4CAF50',
    color: '#ffffff',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    transition: 'background-color 0.2s ease-in-out',
  } as React.CSSProperties,
  output: {
    marginTop: '24px',
    padding: '16px',
    backgroundColor: '#f8f9fa',
    borderRadius: '8px',
  } as React.CSSProperties,
  outputTitle: {
    fontSize: '20px',
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: '12px',
  } as React.CSSProperties,
  outputLine: {
    fontSize: '16px',
    color: '#666666',
    margin: '4px 0',
  } as React.CSSProperties,
};

export default BlockEditor; 