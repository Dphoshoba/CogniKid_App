import React, { useState } from 'react';
import styles from '../../styles/Components.module.css';

interface StoryScene {
  id: string;
  content: string;
  choices: {
    id: string;
    text: string;
    nextSceneId: string;
  }[];
  image?: string;
  background?: string;
  animation?: string;
}

interface Story {
  id: string;
  title: string;
  description: string;
  ageGroup: string;
  subject: string;
  scenes: StoryScene[];
  startSceneId: string;
}

interface StoryBuilderProps {
  onSave: (story: Story) => void;
}

const StoryBuilder: React.FC<StoryBuilderProps> = ({ onSave }) => {
  const [story, setStory] = useState<Story>({
    id: `story-${Date.now()}`,
    title: '',
    description: '',
    ageGroup: '5-8',
    subject: 'general',
    scenes: [],
    startSceneId: '',
  });

  const [currentScene, setCurrentScene] = useState<StoryScene | null>(null);
  const [isEditing, setIsEditing] = useState(false);

  const addScene = () => {
    const newScene: StoryScene = {
      id: `scene-${Date.now()}`,
      content: '',
      choices: [],
    };

    setStory(prev => ({
      ...prev,
      scenes: [...prev.scenes, newScene],
      startSceneId: prev.startSceneId || newScene.id,
    }));

    setCurrentScene(newScene);
    setIsEditing(true);
  };

  const updateScene = (updatedScene: StoryScene) => {
    setStory(prev => ({
      ...prev,
      scenes: prev.scenes.map(scene => 
        scene.id === updatedScene.id ? updatedScene : scene
      ),
    }));
    setCurrentScene(updatedScene);
  };

  const addChoice = (sceneId: string) => {
    const scene = story.scenes.find(s => s.id === sceneId);
    if (!scene) return;

    const newChoice = {
      id: `choice-${Date.now()}`,
      text: '',
      nextSceneId: '',
    };

    const updatedScene = {
      ...scene,
      choices: [...scene.choices, newChoice],
    };

    updateScene(updatedScene);
  };

  const handleSave = () => {
    if (!story.title || !story.description || story.scenes.length === 0) {
      alert('Please fill in all required fields and add at least one scene.');
      return;
    }

    onSave(story);
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h2 className={styles.title}>Story Builder</h2>
        <button
          className={styles.saveButton}
          onClick={handleSave}
        >
          Save Story
        </button>
      </div>

      <div className={styles.storyDetails}>
        <div className={styles.inputGroup}>
          <label className={styles.label}>Title</label>
          <input
            className={styles.input}
            type="text"
            value={story.title}
            onChange={(e) => setStory(prev => ({ ...prev, title: e.target.value }))}
            placeholder="Enter story title"
          />
        </div>

        <div className={styles.inputGroup}>
          <label className={styles.label}>Description</label>
          <textarea
            className={styles.textarea}
            value={story.description}
            onChange={(e) => setStory(prev => ({ ...prev, description: e.target.value }))}
            placeholder="Enter story description"
          />
        </div>

        <div className={styles.row}>
          <div className={styles.inputGroup}>
            <label className={styles.label}>Age Group</label>
            <select
              className={styles.select}
              value={story.ageGroup}
              onChange={(e) => setStory(prev => ({ ...prev, ageGroup: e.target.value }))}
              aria-label="Select age group"
              title="Select age group for the story"
            >
              <option value="3-5">3-5 years</option>
              <option value="5-8">5-8 years</option>
              <option value="8-12">8-12 years</option>
              <option value="12+">12+ years</option>
            </select>
          </div>

          <div className={styles.inputGroup}>
            <label className={styles.label}>Subject</label>
            <select
              className={styles.select}
              value={story.subject}
              onChange={(e) => setStory(prev => ({ ...prev, subject: e.target.value }))}
              aria-label="Select subject"
              title="Select subject for the story"
            >
              <option value="general">General</option>
              <option value="math">Mathematics</option>
              <option value="science">Science</option>
              <option value="language">Language</option>
              <option value="social">Social Studies</option>
            </select>
          </div>
        </div>
      </div>

      <div className={styles.scenesSection}>
        <div className={styles.scenesHeader}>
          <h3 className={styles.subtitle}>Scenes</h3>
          <button
            className={styles.addButton}
            onClick={addScene}
          >
            Add Scene
          </button>
        </div>

        <div className={styles.scenesList}>
          {story.scenes.map(scene => (
            <div
              key={scene.id}
              className={`${styles.sceneCard} ${currentScene?.id === scene.id ? styles.selectedScene : ''}`}
              onClick={() => {
                setCurrentScene(scene);
                setIsEditing(true);
              }}
            >
              <div className={styles.scenePreview}>
                <p className={styles.sceneContent}>
                  {scene.content.substring(0, 100)}
                  {scene.content.length > 100 ? '...' : ''}
                </p>
                <div className={styles.choicesList}>
                  {scene.choices.map(choice => (
                    <div key={choice.id} className={styles.choicePreview}>
                      {choice.text}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {isEditing && currentScene && (
        <div className={styles.editor}>
          <h3 className={styles.subtitle}>Scene Editor</h3>
          <textarea
            className={styles.sceneContent}
            value={currentScene.content}
            onChange={(e) => updateScene({
              ...currentScene,
              content: e.target.value,
            })}
            placeholder="Enter scene content"
          />

          <div className={styles.choicesEditor}>
            <h4 className={styles.subtitle}>Choices</h4>
            {currentScene.choices.map((choice, index) => (
              <div key={choice.id} className={styles.choiceEditor}>
                <input
                  className={styles.input}
                  value={choice.text}
                  onChange={(e) => {
                    const updatedChoices = [...currentScene.choices];
                    updatedChoices[index] = {
                      ...choice,
                      text: e.target.value,
                    };
                    updateScene({
                      ...currentScene,
                      choices: updatedChoices,
                    });
                  }}
                  placeholder="Enter choice text"
                />
                <select
                  className={styles.select}
                  value={choice.nextSceneId}
                  onChange={(e) => {
                    const updatedChoices = [...currentScene.choices];
                    updatedChoices[index] = {
                      ...choice,
                      nextSceneId: e.target.value,
                    };
                    updateScene({
                      ...currentScene,
                      choices: updatedChoices,
                    });
                  }}
                  aria-label={`Select next scene for choice ${index + 1}`}
                  title={`Select the scene that follows choice ${index + 1}`}
                >
                  <option value="">Select next scene</option>
                  {story.scenes
                    .filter(scene => scene.id !== currentScene.id)
                    .map(scene => (
                      <option key={scene.id} value={scene.id}>
                        {scene.content.substring(0, 50)}...
                      </option>
                    ))
                  }
                </select>
              </div>
            ))}
            <button
              className={styles.addButton}
              onClick={() => addChoice(currentScene.id)}
            >
              Add Choice
            </button>
          </div>
        </div>
      )}
    </div>
  );
};


export default StoryBuilder; 