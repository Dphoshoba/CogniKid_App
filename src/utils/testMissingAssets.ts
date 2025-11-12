/**
 * Test script to check for missing assets across all lessons
 */

import AssetChecker from './assetChecker';

export const testAllMissingAssets = async () => {
  console.log('🔍 Scanning all lessons for missing assets...\n');
  
  const checker = new AssetChecker();
  const missingAssets = await checker.checkAllAssets();
  
  console.log(checker.generateReport());
  
  const { images, sounds } = checker.getMissingAssetsByType();
  
  console.log(`\n📊 Summary:`);
  console.log(`   🖼️  Missing Images: ${images.length}`);
  console.log(`   🔊 Missing Sounds: ${sounds.length}`);
  console.log(`   📚 Total Missing: ${missingAssets.length}`);
  
  if (missingAssets.length > 0) {
    console.log('\n💡 Recommendations:');
    console.log('   1. Check if image/sound files exist in public/assets/');
    console.log('   2. Verify file paths in courses.ts are correct');
    console.log('   3. Ensure files are properly served by the development server');
    console.log('   4. Consider using FallbackContent component for missing assets');
  }
  
  return missingAssets;
};

// Auto-run if this file is executed directly
if (typeof window !== 'undefined') {
  testAllMissingAssets().catch(console.error);
}









