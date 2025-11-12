/**
 * Performance Monitoring Utility
 * 
 * This utility helps monitor and optimize app performance by:
 * - Measuring component render times
 * - Tracking bundle sizes
 * - Monitoring memory usage
 * - Providing performance insights
 */

import React from 'react';

interface PerformanceMetrics {
  componentName: string;
  renderTime: number;
  memoryUsage?: number;
  timestamp: number;
}

class PerformanceMonitor {
  private static instance: PerformanceMonitor;
  private metrics: PerformanceMetrics[] = [];
  private observers: PerformanceObserver[] = [];

  private constructor() {
    this.initializePerformanceObserver();
  }

  static getInstance(): PerformanceMonitor {
    if (!PerformanceMonitor.instance) {
      PerformanceMonitor.instance = new PerformanceMonitor();
    }
    return PerformanceMonitor.instance;
  }

  private initializePerformanceObserver(): void {
    if (typeof window !== 'undefined' && 'PerformanceObserver' in window) {
      // Monitor long tasks
      const longTaskObserver = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          console.warn(`Long task detected: ${entry.duration}ms`, entry);
        }
      });
      longTaskObserver.observe({ entryTypes: ['longtask'] });
      this.observers.push(longTaskObserver);

      // Monitor layout shifts
      const layoutShiftObserver = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          if ((entry as any).value > 0.1) {
            console.warn(`Layout shift detected: ${(entry as any).value}`, entry);
          }
        }
      });
      layoutShiftObserver.observe({ entryTypes: ['layout-shift'] });
      this.observers.push(layoutShiftObserver);
    }
  }

  /**
   * Measure component render time
   */
  measureRenderTime<T extends React.ComponentType<any>>(
    Component: T,
    componentName: string
  ): T {
    return ((props: any) => {
      const startTime = performance.now();
      
      const result = React.createElement(Component, props);
      
      // Use useEffect to measure after render
      React.useEffect(() => {
        const endTime = performance.now();
        const renderTime = endTime - startTime;
        
        this.recordMetric({
          componentName,
          renderTime,
          memoryUsage: this.getMemoryUsage(),
          timestamp: Date.now()
        });
      });

      return result;
    }) as T;
  }

  /**
   * Record performance metric
   */
  recordMetric(metric: PerformanceMetrics): void {
    this.metrics.push(metric);
    
    // Keep only last 100 metrics to prevent memory leaks
    if (this.metrics.length > 100) {
      this.metrics = this.metrics.slice(-100);
    }

    // Log slow renders
    if (metric.renderTime > 16) { // More than one frame at 60fps
      console.warn(`Slow render detected: ${metric.componentName} took ${metric.renderTime.toFixed(2)}ms`);
    }
  }

  /**
   * Get current memory usage (if available)
   */
  private getMemoryUsage(): number | undefined {
    if (typeof window !== 'undefined' && 'memory' in performance) {
      return (performance as any).memory.usedJSHeapSize;
    }
    return undefined;
  }

  /**
   * Get performance summary
   */
  getPerformanceSummary(): {
    averageRenderTime: number;
    slowestComponent: string;
    totalMetrics: number;
    memoryUsage?: number;
  } {
    if (this.metrics.length === 0) {
      return {
        averageRenderTime: 0,
        slowestComponent: 'N/A',
        totalMetrics: 0
      };
    }

    const totalRenderTime = this.metrics.reduce((sum, metric) => sum + metric.renderTime, 0);
    const averageRenderTime = totalRenderTime / this.metrics.length;
    
    const slowestMetric = this.metrics.reduce((slowest, current) => 
      current.renderTime > slowest.renderTime ? current : slowest
    );

    return {
      averageRenderTime: Math.round(averageRenderTime * 100) / 100,
      slowestComponent: slowestMetric.componentName,
      totalMetrics: this.metrics.length,
      memoryUsage: this.getMemoryUsage()
    };
  }

  /**
   * Get bundle size information
   */
  getBundleInfo(): {
    totalSize: number;
    chunkCount: number;
    largestChunk: string;
  } {
    if (typeof window === 'undefined') {
      return { totalSize: 0, chunkCount: 0, largestChunk: 'N/A' };
    }

    const scripts = Array.from(document.querySelectorAll('script[src]'));
    let totalSize = 0;
    let largestChunk = '';
    let largestSize = 0;

    scripts.forEach(script => {
      const src = script.getAttribute('src');
      if (src && src.includes('static/js/')) {
        // This is a rough estimate - in production you'd want to fetch actual sizes
        const estimatedSize = 100000; // 100KB estimate per chunk
        totalSize += estimatedSize;
        
        if (estimatedSize > largestSize) {
          largestSize = estimatedSize;
          largestChunk = src;
        }
      }
    });

    return {
      totalSize,
      chunkCount: scripts.length,
      largestChunk: largestChunk.split('/').pop() || 'N/A'
    };
  }

  /**
   * Cleanup observers
   */
  cleanup(): void {
    this.observers.forEach(observer => observer.disconnect());
    this.observers = [];
  }
}

export default PerformanceMonitor;
