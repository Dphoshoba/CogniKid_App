/**
 * Asset Checker Utility
 * Scans all exercises for missing images, sounds, and other assets
 */

import { courses } from '../data/courses';

interface MissingAsset {
  courseId: string;
  moduleId: string;
  exerciseId: string;
  assetType: 'image' | 'sound';
  assetPath: string;
  reason: 'file_not_found' | 'invalid_path' | 'access_denied';
}

export class AssetChecker {
  private missingAssets: MissingAsset[] = [];

  async checkAllAssets(): Promise<MissingAsset[]> {
    this.missingAssets = [];
    
    for (const course of courses) {
      for (const module of course.modules) {
        if (module.content.exercises) {
          for (const exercise of module.content.exercises) {
            await this.checkExerciseAssets(course.id, module.id, exercise);
          }
        }
      }
    }
    
    return this.missingAssets;
  }

  private async checkExerciseAssets(courseId: string, moduleId: string, exercise: any) {
    // Check images
    if (exercise.images) {
      for (const imagePath of exercise.images) {
        const isValid = await this.checkAssetExists(imagePath);
        if (!isValid) {
          this.missingAssets.push({
            courseId,
            moduleId,
            exerciseId: exercise.id,
            assetType: 'image',
            assetPath: imagePath,
            reason: 'file_not_found'
          });
        }
      }
    }

    // Check sounds
    if (exercise.sounds) {
      for (const sound of exercise.sounds) {
        const isValid = await this.checkAssetExists(sound.url);
        if (!isValid) {
          this.missingAssets.push({
            courseId,
            moduleId,
            exerciseId: exercise.id,
            assetType: 'sound',
            assetPath: sound.url,
            reason: 'file_not_found'
          });
        }
      }
    }
  }

  private async checkAssetExists(assetPath: string): Promise<boolean> {
    try {
      const response = await fetch(assetPath, { method: 'HEAD' });
      return response.ok;
    } catch (error) {
      return false;
    }
  }

  generateReport(): string {
    if (this.missingAssets.length === 0) {
      return '✅ All assets are present!';
    }

    let report = `❌ Found ${this.missingAssets.length} missing assets:\n\n`;
    
    const groupedByCourse = this.missingAssets.reduce((acc, asset) => {
      if (!acc[asset.courseId]) {
        acc[asset.courseId] = [];
      }
      acc[asset.courseId].push(asset);
      return acc;
    }, {} as Record<string, MissingAsset[]>);

    for (const [courseId, assets] of Object.entries(groupedByCourse)) {
      report += `📚 Course: ${courseId}\n`;
      
      const groupedByModule = assets.reduce((acc, asset) => {
        if (!acc[asset.moduleId]) {
          acc[asset.moduleId] = [];
        }
        acc[asset.moduleId].push(asset);
        return acc;
      }, {} as Record<string, MissingAsset[]>);

      for (const [moduleId, moduleAssets] of Object.entries(groupedByModule)) {
        report += `  📖 Module: ${moduleId}\n`;
        
        for (const asset of moduleAssets) {
          report += `    🎯 Exercise: ${asset.exerciseId}\n`;
          report += `      ${asset.assetType === 'image' ? '🖼️' : '🔊'} ${asset.assetPath}\n`;
        }
      }
      report += '\n';
    }

    return report;
  }

  getMissingAssetsByType(): { images: MissingAsset[], sounds: MissingAsset[] } {
    return {
      images: this.missingAssets.filter(asset => asset.assetType === 'image'),
      sounds: this.missingAssets.filter(asset => asset.assetType === 'sound')
    };
  }
}

export default AssetChecker;









