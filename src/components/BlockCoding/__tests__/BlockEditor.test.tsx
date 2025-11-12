import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import BlockEditor from '../BlockEditor';

describe('BlockEditor', () => {
  it('renders the toolbar actions', () => {
    render(<BlockEditor />);

    expect(screen.getByText('Add Move Block')).toBeInTheDocument();
    expect(screen.getByText('Add Turn Block')).toBeInTheDocument();
    expect(screen.getByText('Add Repeat Block')).toBeInTheDocument();
  });

  it('adds a block when the corresponding button is clicked', () => {
    render(<BlockEditor />);

    fireEvent.click(screen.getByText('Add Move Block'));

    const inputs = screen.getAllByRole('spinbutton');
    expect(inputs[0]).toHaveValue(1);
  });

  it('allows block values to be updated', () => {
    render(<BlockEditor />);
    fireEvent.click(screen.getByText('Add Turn Block'));

    const input = screen.getByRole('spinbutton', { name: /turn value/i });
    fireEvent.change(input, { target: { value: '3' } });

    expect(input).toHaveValue(3);
  });

  it('removes a block when the remove button is clicked', () => {
    render(<BlockEditor />);
    fireEvent.click(screen.getByText('Add Repeat Block'));

    const removeButton = screen.getByRole('button', { name: /remove repeat block/i });
    fireEvent.click(removeButton);

    expect(screen.queryByLabelText(/repeat value/i)).not.toBeInTheDocument();
  });

  it('generates output when the program is run', () => {
    render(<BlockEditor />);
    fireEvent.click(screen.getByText('Add Move Block'));
    fireEvent.click(screen.getByText('Run Program'));

    expect(screen.getByText('Output:')).toBeInTheDocument();
    expect(screen.getByText(/Move forward/)).toBeInTheDocument();
  });
});