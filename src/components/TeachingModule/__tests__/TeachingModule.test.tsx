import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import TeachingModule from '../TeachingModule';

const mockNavigate = jest.fn();

jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useNavigate: () => mockNavigate
}));

const questions = [
  {
    id: 'q1',
    text: 'What color is the sky on a clear day?',
    options: ['Blue', 'Green', 'Red', 'Purple'],
    correctAnswer: 'Blue'
  },
  {
    id: 'q2',
    text: 'How many days are in a week?',
    options: ['Five', 'Six', 'Seven', 'Eight'],
    correctAnswer: 'Seven'
  }
];

const renderModule = (props: Partial<React.ComponentProps<typeof TeachingModule>> = {}) =>
  render(
    <MemoryRouter>
      <TeachingModule
        title="Weather Basics"
        content="Understanding the basics of daily weather observations."
        questions={questions}
        {...props}
      />
    </MemoryRouter>
  );

describe('TeachingModule', () => {
  beforeEach(() => {
    mockNavigate.mockReset();
  });

  it('renders content and first question', () => {
    renderModule();

    expect(screen.getByText('Weather Basics')).toBeInTheDocument();
    expect(screen.getByText(/Understanding the basics/)).toBeInTheDocument();
    expect(screen.getByText(/Question 1 of 2/)).toBeInTheDocument();
    expect(screen.getByText('What color is the sky on a clear day?')).toBeInTheDocument();
  });

  it('advances through questions when answers are selected', () => {
    renderModule();

    fireEvent.click(screen.getByText('Blue'));
    expect(screen.getByText(/Question 2 of 2/)).toBeInTheDocument();
    expect(screen.getByText('How many days are in a week?')).toBeInTheDocument();
  });

  it('shows results and calls onComplete after answering all questions', () => {
    const onComplete = jest.fn();
    renderModule({ onComplete });

    fireEvent.click(screen.getByText('Blue'));
    fireEvent.click(screen.getByText('Seven'));

    expect(screen.getByText('Quiz Results')).toBeInTheDocument();
    expect(screen.getByText('You scored 2 out of 2!')).toBeInTheDocument();
    expect(onComplete).toHaveBeenCalledWith(2);
  });

  it('resets when the learner chooses to try again', () => {
    renderModule();

    fireEvent.click(screen.getByText('Green'));
    fireEvent.click(screen.getByText('Seven'));
    fireEvent.click(screen.getByText('Try Again'));

    expect(screen.getByText(/Question 1 of 2/)).toBeInTheDocument();
    expect(screen.queryByText('Quiz Results')).not.toBeInTheDocument();
  });

  it('navigates back when back to dashboard is clicked', () => {
    renderModule();

    fireEvent.click(screen.getByText('Blue'));
    fireEvent.click(screen.getByText('Seven'));
    fireEvent.click(screen.getByText('Back to Dashboard'));

    expect(mockNavigate).toHaveBeenCalledWith(-1);
  });
});