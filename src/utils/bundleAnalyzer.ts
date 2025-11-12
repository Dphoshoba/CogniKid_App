/**
 * Bundle Analyzer Utility
 * 
 * This utility helps analyze and optimize bundle size by:
 * - Tracking component imports
 * - Identifying large dependencies
 * - Suggesting optimization strategies
 * - Monitoring bundle growth
 */

interface BundleInfo {
  componentName: string;
  size: number;
  dependencies: string[];
  isLazyLoaded: boolean;
}

interface OptimizationSuggestion {
  type: 'lazy-load' | 'split-chunk' | 'remove-unused' | 'optimize-import';
  component: string;
  description: string;
  potentialSavings: number;
}

class BundleAnalyzer {
  private static instance: BundleAnalyzer;
  private components: Map<string, BundleInfo> = new Map();
  private largeDependencies: Map<string, number> = new Map();

  private constructor() {
    this.initializeDependencyTracking();
  }

  static getInstance(): BundleAnalyzer {
    if (!BundleAnalyzer.instance) {
      BundleAnalyzer.instance = new BundleAnalyzer();
    }
    return BundleAnalyzer.instance;
  }

  private initializeDependencyTracking(): void {
    // Track common large dependencies
    this.largeDependencies.set('react', 45000); // ~45KB
    this.largeDependencies.set('react-dom', 130000); // ~130KB
    this.largeDependencies.set('chart.js', 250000); // ~250KB
    this.largeDependencies.set('tone', 180000); // ~180KB
    this.largeDependencies.set('@tensorflow/tfjs', 800000); // ~800KB
    this.largeDependencies.set('react-chartjs-2', 50000); // ~50KB
  }

  /**
   * Register a component for analysis
   */
  registerComponent(
    name: string, 
    dependencies: string[] = [], 
    isLazyLoaded: boolean = false
  ): void {
    const size = this.calculateComponentSize(dependencies);
    this.components.set(name, {
      componentName: name,
      size,
      dependencies,
      isLazyLoaded
    });
  }

  /**
   * Calculate estimated component size based on dependencies
   */
  private calculateComponentSize(dependencies: string[]): number {
    return dependencies.reduce((total, dep) => {
      return total + (this.largeDependencies.get(dep) || 0);
    }, 0);
  }

  /**
   * Get bundle analysis report
   */
  getAnalysisReport(): {
    totalSize: number;
    lazyLoadedComponents: number;
    suggestions: OptimizationSuggestion[];
    largestComponents: BundleInfo[];
  } {
    const components = Array.from(this.components.values());
    const totalSize = components.reduce((sum, comp) => sum + comp.size, 0);
    const lazyLoadedComponents = components.filter(comp => comp.isLazyLoaded).length;
    
    const suggestions = this.generateOptimizationSuggestions(components);
    const largestComponents = components
      .sort((a, b) => b.size - a.size)
      .slice(0, 5);

    return {
      totalSize,
      lazyLoadedComponents,
      suggestions,
      largestComponents
    };
  }

  /**
   * Generate optimization suggestions
   */
  private generateOptimizationSuggestions(components: BundleInfo[]): OptimizationSuggestion[] {
    const suggestions: OptimizationSuggestion[] = [];

    // Find components that could be lazy loaded
    const nonLazyComponents = components.filter(comp => !comp.isLazyLoaded && comp.size > 50000);
    nonLazyComponents.forEach(comp => {
      suggestions.push({
        type: 'lazy-load',
        component: comp.componentName,
        description: `Consider lazy loading ${comp.componentName} to reduce initial bundle size`,
        potentialSavings: comp.size * 0.8 // Assume 80% savings
      });
    });

    // Find components with large dependencies
    const heavyComponents = components.filter(comp => comp.size > 100000);
    heavyComponents.forEach(comp => {
      const largeDeps = comp.dependencies.filter(dep => 
        (this.largeDependencies.get(dep) || 0) > 50000
      );
      
      if (largeDeps.length > 0) {
        suggestions.push({
          type: 'split-chunk',
          component: comp.componentName,
          description: `Split ${comp.componentName} to separate chunk due to large dependencies: ${largeDeps.join(', ')}`,
          potentialSavings: comp.size * 0.3
        });
      }
    });

    // Find unused dependencies
    const allDeps = new Set<string>();
    components.forEach(comp => {
      comp.dependencies.forEach(dep => allDeps.add(dep));
    });

    const usedDeps = new Set<string>();
    components.forEach(comp => {
      comp.dependencies.forEach(dep => usedDeps.add(dep));
    });

    // This is a simplified check - in reality you'd need more sophisticated analysis
    const potentiallyUnused = Array.from(allDeps).filter(dep => 
      !usedDeps.has(dep) && this.largeDependencies.has(dep)
    );

    potentiallyUnused.forEach(dep => {
      suggestions.push({
        type: 'remove-unused',
        component: dep,
        description: `Consider removing unused dependency: ${dep}`,
        potentialSavings: this.largeDependencies.get(dep) || 0
      });
    });

    return suggestions.slice(0, 10); // Limit to top 10 suggestions
  }

  /**
   * Get performance recommendations
   */
  getPerformanceRecommendations(): string[] {
    const report = this.getAnalysisReport();
    const recommendations: string[] = [];

    if (report.totalSize > 1000000) { // 1MB
      recommendations.push('Bundle size is large (>1MB). Consider code splitting and lazy loading.');
    }

    if (report.lazyLoadedComponents < report.largestComponents.length * 0.5) {
      recommendations.push('Less than 50% of large components are lazy loaded. Increase lazy loading.');
    }

    if (report.suggestions.length > 5) {
      recommendations.push('Multiple optimization opportunities available. Review suggestions.');
    }

    const chartComponents = report.largestComponents.filter(comp => 
      comp.dependencies.includes('chart.js') || comp.dependencies.includes('react-chartjs-2')
    );

    if (chartComponents.length > 1) {
      recommendations.push('Multiple components use Chart.js. Consider creating a shared chart component.');
    }

    return recommendations;
  }

  /**
   * Log bundle analysis to console
   */
  logAnalysis(): void {
    const report = this.getAnalysisReport();
    const recommendations = this.getPerformanceRecommendations();

    console.group('📦 Bundle Analysis Report');
    console.log(`Total estimated size: ${(report.totalSize / 1024).toFixed(2)} KB`);
    console.log(`Lazy loaded components: ${report.lazyLoadedComponents}`);
    console.log(`Total components: ${this.components.size}`);
    
    console.group('🔍 Largest Components');
    report.largestComponents.forEach(comp => {
      console.log(`${comp.componentName}: ${(comp.size / 1024).toFixed(2)} KB ${comp.isLazyLoaded ? '(lazy)' : ''}`);
    });
    console.groupEnd();

    if (report.suggestions.length > 0) {
      console.group('💡 Optimization Suggestions');
      report.suggestions.forEach(suggestion => {
        console.log(`${suggestion.type}: ${suggestion.component} - ${suggestion.description}`);
        console.log(`Potential savings: ${(suggestion.potentialSavings / 1024).toFixed(2)} KB`);
      });
      console.groupEnd();
    }

    if (recommendations.length > 0) {
      console.group('🚀 Performance Recommendations');
      recommendations.forEach(rec => console.log(rec));
      console.groupEnd();
    }

    console.groupEnd();
  }
}

export default BundleAnalyzer;









