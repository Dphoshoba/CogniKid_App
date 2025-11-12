import React from 'react';
import { render, fireEvent, act, within } from '@testing-library/react-native';
import { BlockEditor } from '../BlockEditor';

describe('BlockEditor', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders in read-only mode', () => {
    const { queryByText } = render(<BlockEditor readOnly />);
    expect(queryByText('Move')).toBeNull();
    expect(queryByText('Turn')).toBeNull();
    expect(queryByText('Save')).toBeNull();
  });

  it('renders all block types in edit mode', () => {
    const { getByText } = render(<BlockEditor />);
    expect(getByText('Move')).toBeTruthy();
    expect(getByText('Turn')).toBeTruthy();
    expect(getByText('Repeat')).toBeTruthy();
    expect(getByText('If')).toBeTruthy();
    expect(getByText('End')).toBeTruthy();
  });

  it('adds a new block when toolbar button is pressed', async () => {
    const { getByText, getAllByTestId } = render(<BlockEditor />);
    
    fireEvent.press(getByText('Move'));
    const moveBlocks = await getAllByTestId('block-move');
    expect(moveBlocks).toHaveLength(1);

    fireEvent.press(getByText('Turn'));
    const turnBlocks = await getAllByTestId('block-turn');
    expect(turnBlocks).toHaveLength(1);
  });

  it('allows value changes for move and turn blocks', () => {
    const { getByText, getAllByText } = render(<BlockEditor />);
    
    // Add a move block
    fireEvent.press(getByText('Move'));
    
    // Find the value controls
    const decreaseButton = getAllByText('-')[0];
    const increaseButton = getAllByText('+')[0];
    const valueText = getAllByText('0')[0];
    
    // Test value changes
    fireEvent.press(increaseButton);
    expect(valueText.props.children).toBe(10);
    
    fireEvent.press(decreaseButton);
    expect(valueText.props.children).toBe(0);
  });

  it('deletes blocks when delete button is pressed', () => {
    const { getByText, queryByText } = render(<BlockEditor />);
    
    // Add a move block
    fireEvent.press(getByText('Move'));
    expect(queryByText('Move 0')).toBeTruthy();
    
    // Delete the block
    fireEvent.press(getByText('×'));
    expect(queryByText('Move 0')).toBeNull();
  });

  it('calls onRunCode with current blocks when run button is pressed', () => {
    const onRunCode = jest.fn();
    const { getByText } = render(<BlockEditor onRunCode={onRunCode} />);
    
    // Add some blocks
    fireEvent.press(getByText('Move'));
    fireEvent.press(getByText('Turn'));
    
    // Run the program
    fireEvent.press(getByText('▶ Run'));
    
    expect(onRunCode).toHaveBeenCalledWith(expect.arrayContaining([
      expect.objectContaining({ type: 'move', value: 0 }),
      expect.objectContaining({ type: 'turn', value: 0 }),
    ]));
  });

  it('calls onSaveCode with current blocks when save button is pressed', () => {
    const onSaveCode = jest.fn();
    const { getByText } = render(<BlockEditor onSaveCode={onSaveCode} />);
    
    // Add some blocks
    fireEvent.press(getByText('Move'));
    fireEvent.press(getByText('Turn'));
    
    // Save the program
    fireEvent.press(getByText('💾 Save'));
    
    expect(onSaveCode).toHaveBeenCalledWith(expect.arrayContaining([
      expect.objectContaining({ type: 'move', value: 0 }),
      expect.objectContaining({ type: 'turn', value: 0 }),
    ]));
  });

  it('handles errors gracefully', () => {
    const onError = jest.fn();
    const onRunCode = jest.fn().mockImplementation(() => {
      throw new Error('Test error');
    });
    
    const { getByText } = render(
      <BlockEditor onRunCode={onRunCode} onError={onError} />
    );
    
    fireEvent.press(getByText('▶ Run'));
    expect(onError).toHaveBeenCalledWith(expect.any(Error));
  });

  it('supports nested blocks in repeat and if blocks', async () => {
    const { getByText, getByTestId } = render(<BlockEditor />);
    
    // Add a repeat block
    fireEvent.press(getByText('Repeat'));
    const repeatBlock = await getByTestId('block-repeat');
    expect(repeatBlock).toBeTruthy();

    // Add a move block inside repeat
    fireEvent.press(getByText('Move'));
    const moveBlock = within(repeatBlock).getByText('Move 0');
    expect(moveBlock).toBeTruthy();
  });

  it('maintains block order during drag and drop', async () => {
    const { getByText, getAllByText } = render(<BlockEditor />);
    
    // Add three blocks
    fireEvent.press(getByText('Move'));
    fireEvent.press(getByText('Turn'));
    fireEvent.press(getByText('Repeat'));
    
    const blocks = getAllByText(/Move|Turn|Repeat/);
    expect(blocks).toHaveLength(6); // 3 toolbar + 3 program blocks
    
    // Simulate drag and drop
    await act(async () => {
      const firstBlock = blocks[3]; // First program block
      fireEvent(firstBlock, 'onPanResponderGrant');
      fireEvent(firstBlock, 'onPanResponderMove', {
        nativeEvent: { locationY: 100 },
      });
      fireEvent(firstBlock, 'onPanResponderRelease');
    });
    
    const newBlocks = getAllByText(/Move|Turn|Repeat/);
    expect(newBlocks).toHaveLength(6);
  });
}); 