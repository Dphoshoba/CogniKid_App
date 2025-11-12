import React from 'react';
import { render, fireEvent, act } from '@testing-library/react-native';
import { BrowserRouter } from 'react-router-dom';
import TeachingModule from '../TeachingModule';

const mockNavigate = jest.fn();

jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useNavigate: () => mockNavigate,
}));

const mockModuleData = {
  moduleId: 'test-module',
  title: 'Test Module',
  description: 'Test Description',
  sections: [
    {
      id: 'section-1',
      title: 'Section 1',
      content: 'Content 1',
      questions: [
        {
          id: 'q1',
          text: 'Question 1',
          options: ['A', 'B', 'C', 'D'],
          correctAnswer: 0,
          explanation: 'Explanation 1',
        },
      ],
    },
    {
      id: 'section-2',
      title: 'Section 2',
      content: 'Content 2',
      questions: [
        {
          id: 'q2',
          text: 'Question 2',
          options: ['W', 'X', 'Y', 'Z'],
          correctAnswer: 1,
          explanation: 'Explanation 2',
        },
      ],
    },
  ],
};

describe('TeachingModule', () => {
  beforeEach(() => {
    mockNavigate.mockClear();
  });

  const renderWithRouter = (component: React.ReactElement) => {
    return render(<BrowserRouter>{component}</BrowserRouter>);
  };

  it('renders correctly', () => {
    const { getByText } = renderWithRouter(
      <TeachingModule {...mockModuleData} />
    );

    expect(getByText('Test Module')).toBeTruthy();
    expect(getByText('Test Description')).toBeTruthy();
    expect(getByText('Section 1')).toBeTruthy();
    expect(getByText('Content 1')).toBeTruthy();
  });

  it('navigates through sections', () => {
    const { getByText } = renderWithRouter(
      <TeachingModule {...mockModuleData} />
    );

    // Initial section
    expect(getByText('Section 1')).toBeTruthy();
    expect(getByText('Content 1')).toBeTruthy();

    // Navigate to next section
    fireEvent.press(getByText('Next'));
    expect(getByText('Section 2')).toBeTruthy();
    expect(getByText('Content 2')).toBeTruthy();

    // Navigate back
    fireEvent.press(getByText('Back'));
    expect(getByText('Section 1')).toBeTruthy();
    expect(getByText('Content 1')).toBeTruthy();
  });

  it('shows quiz after last section', () => {
    const { getByText } = renderWithRouter(
      <TeachingModule {...mockModuleData} />
    );

    // Navigate to last section
    fireEvent.press(getByText('Next'));
    expect(getByText('Take Quiz')).toBeTruthy();

    // Start quiz
    fireEvent.press(getByText('Take Quiz'));
    expect(getByText('Comprehension Quiz')).toBeTruthy();
    expect(getByText('Question 1')).toBeTruthy();
    expect(getByText('Question 2')).toBeTruthy();
  });

  it('handles quiz submission and feedback', async () => {
    const mockOnComplete = jest.fn();
    const { getByText, getAllByText } = renderWithRouter(
      <TeachingModule {...mockModuleData} onComplete={mockOnComplete} />
    );

    // Navigate to quiz
    fireEvent.press(getByText('Next'));
    fireEvent.press(getByText('Take Quiz'));

    // Answer questions
    fireEvent.press(getAllByText('A')[0]); // Correct answer for Q1
    fireEvent.press(getAllByText('X')[0]); // Correct answer for Q2

    // Submit quiz
    await act(async () => {
      fireEvent.press(getByText('Submit Answers'));
    });

    // Check feedback
    expect(getByText('Your Score: 100%')).toBeTruthy();
    expect(mockOnComplete).toHaveBeenCalledWith(100);
  });

  it('navigates back to dashboard', () => {
    const { getByText } = renderWithRouter(
      <TeachingModule {...mockModuleData} />
    );

    fireEvent.press(getByText('Back to Dashboard'));
    expect(mockNavigate).toHaveBeenCalledWith(-1);
  });
});

describe('TeachingModule Error Handling', () => {
  const renderWithRouter = (component: React.ReactElement) => {
    return render(<BrowserRouter>{component}</BrowserRouter>);
  };

  it('handles missing sections gracefully', () => {
    const { getByText } = renderWithRouter(
      <TeachingModule
        moduleId="test"
        title="Test"
        description="Test"
        sections={[]}
      />
    );

    expect(getByText('Test')).toBeTruthy();
  });

  it('handles missing questions gracefully', () => {
    const { getByText } = renderWithRouter(
      <TeachingModule
        moduleId="test"
        title="Test"
        description="Test"
        sections={[{ id: 'test', title: 'Test', content: 'Test', questions: [] }]}
      />
    );

    expect(getByText('Test')).toBeTruthy();
  });
}); 