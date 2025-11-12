import React, { useRef } from 'react';

interface WebInputProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  placeholderTextColor?: string;
  style?: React.CSSProperties;
  multiline?: boolean;
  numberOfLines?: number;
  keyboardType?: 'default' | 'numeric' | 'email-address' | 'phone-pad';
  secureTextEntry?: boolean;
  autoCapitalize?: 'none' | 'sentences' | 'words' | 'characters';
  autoCorrect?: boolean;
  autoFocus?: boolean;
  editable?: boolean;
  maxLength?: number;
  onBlur?: () => void;
  onFocus?: () => void;
  onSubmitEditing?: () => void;
}

const WebInput: React.FC<WebInputProps> = ({
  value,
  onChangeText,
  style,
  placeholder,
  placeholderTextColor,
  multiline = false,
  numberOfLines = 1,
  keyboardType = 'default',
  secureTextEntry = false,
  autoCapitalize = 'none',
  autoCorrect = true,
  autoFocus = false,
  editable = true,
  maxLength,
  onBlur,
  onFocus,
  onSubmitEditing,
}) => {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    onChangeText(e.target.value);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !multiline && onSubmitEditing) {
      onSubmitEditing();
    }
  };

  const commonStyle: React.CSSProperties = {
    ...styles.input,
    ...(style as React.CSSProperties),
    color: placeholderTextColor,
  };

  return (
    <div style={styles.container}>
      {multiline ? (
        <textarea
          ref={textareaRef}
          value={value}
          onChange={handleChange}
          onKeyPress={handleKeyPress}
          placeholder={placeholder}
          style={{
            ...commonStyle,
            resize: 'none',
            minHeight: `${numberOfLines * 24}px`,
          }}
          autoCapitalize={autoCapitalize}
          autoCorrect={autoCorrect ? 'on' : 'off'}
          autoFocus={autoFocus}
          disabled={!editable}
          maxLength={maxLength}
          onBlur={onBlur}
          onFocus={onFocus}
        />
      ) : (
        <input
          ref={inputRef}
          value={value}
          onChange={handleChange}
          onKeyPress={handleKeyPress}
          placeholder={placeholder}
          style={commonStyle}
          type={secureTextEntry ? 'password' : keyboardType === 'numeric' ? 'number' : 'text'}
          autoCapitalize={autoCapitalize}
          autoCorrect={autoCorrect ? 'on' : 'off'}
          autoFocus={autoFocus}
          disabled={!editable}
          maxLength={maxLength}
          onBlur={onBlur}
          onFocus={onFocus}
        />
      )}
    </div>
  );
};

const styles = {
  container: {
    width: '100%',
  } as React.CSSProperties,
  input: {
    width: '100%',
    padding: '8px 12px',
    fontSize: '16px',
    borderRadius: '4px',
    border: '1px solid #ccc',
    backgroundColor: '#ffffff',
    outline: 'none',
    transition: 'border-color 0.2s ease-in-out',
  } as React.CSSProperties,
};

export default WebInput; 