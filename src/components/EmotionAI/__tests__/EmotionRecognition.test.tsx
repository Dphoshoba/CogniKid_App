import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import EmotionRecognition from '../EmotionRecognition';

describe('EmotionRecognition', () => {
  it('lists all available emotions', () => {
    render(<EmotionRecognition />);

    expect(screen.getByText('Happy')).toBeInTheDocument();
    expect(screen.getByText('Sad')).toBeInTheDocument();
    expect(screen.getByText('Angry')).toBeInTheDocument();
    expect(screen.getByText('Surprised')).toBeInTheDocument();
  });

  it('displays the interaction panel after selecting an emotion', () => {
    render(<EmotionRecognition />);

    fireEvent.click(screen.getByText('Happy'));

    expect(
      screen.getByRole('heading', {
        name: /how would you recognize someone feeling happy/i
      })
    ).toBeInTheDocument();
    expect(
      screen.getByPlaceholderText(/describe how you might recognize this emotion/i)
    ).toBeInTheDocument();
  });

  it('enables the submit button only when input has content', () => {
    render(<EmotionRecognition />);
    fireEvent.click(screen.getByText('Sad'));

    const textarea = screen.getByRole('textbox');
    const submit = screen.getByRole('button', { name: /check answer/i });

    expect(submit).toBeDisabled();

    fireEvent.change(textarea, { target: { value: 'Crying softly' } });
    expect(submit).toBeEnabled();
  });

  it('provides encouraging feedback when examples match', () => {
    render(<EmotionRecognition />);
    fireEvent.click(screen.getByText('Angry'));

    const textarea = screen.getByRole('textbox');
    fireEvent.change(textarea, { target: { value: 'Crossed arms and a red face' } });
    fireEvent.click(screen.getByRole('button', { name: /check answer/i }));

    expect(
      screen.getByText("Great job! You've correctly identified the emotion!")
    ).toBeInTheDocument();
  });

  it('encourages a retry when the description does not match', () => {
    render(<EmotionRecognition />);
    fireEvent.click(screen.getByText('Surprised'));

    fireEvent.change(screen.getByRole('textbox'), { target: { value: 'Taking a nap' } });
    fireEvent.click(screen.getByRole('button', { name: /check answer/i }));

    expect(
      screen.getByText('Try again! Think about how this emotion might look or feel.')
    ).toBeInTheDocument();
  });
});