import React, { useEffect, useCallback, useMemo, useRef } from 'react';
import PerformanceMonitor from '../utils/performanceMonitor';
import BundleAnalyzer from '../utils/bundleAnalyzer';
import { debugLog, isDebugEnabled } from '../utils/logger';

/**
 * Performance Optimization Hook
 * 
 * This hook provides performance optimization utilities including:
 * - Memoization helpers
 * - Debouncing
 * - Performance monitoring
 * - Bundle analysis
 */

interface UsePerformanceOptimizationOptions {
  componentName: string;
  enableMonitoring?: boolean;
  enableBundleAnalysis?: boolean;
  debounceMs?: number;
}

export const usePerformanceOptimization = (options: UsePerformanceOptimizationOptions) => {
  const {
    componentName,
    enableMonitoring = true,
    enableBundleAnalysis = false,
    debounceMs = 300
  } = options;

  const performanceMonitor = useMemo(() => PerformanceMonitor.getInstance(), []);
  const bundleAnalyzer = useMemo(() => BundleAnalyzer.getInstance(), []);
  const debounceTimeoutRef = useRef<NodeJS.Timeout>();

  // Register component for monitoring
  useEffect(() => {
    if (enableMonitoring) {
      bundleAnalyzer.registerComponent(componentName, [], false);
    }
  }, [componentName, enableMonitoring, bundleAnalyzer]);

  // Debounced function creator
  const createDebouncedFunction = useCallback(<T extends (...args: any[]) => any>(
    func: T,
    delay: number = debounceMs
  ): T => {
    return ((...args: Parameters<T>) => {
      if (debounceTimeoutRef.current) {
        clearTimeout(debounceTimeoutRef.current);
      }
      
      debounceTimeoutRef.current = setTimeout(() => {
        func(...args);
      }, delay);
    }) as T;
  }, [debounceMs]);

  // Performance metrics getter
  const getPerformanceMetrics = useCallback(() => {
    return performanceMonitor.getPerformanceSummary();
  }, [performanceMonitor]);

  // Bundle analysis getter
  const getBundleAnalysis = useCallback(() => {
    if (enableBundleAnalysis) {
      return bundleAnalyzer.getAnalysisReport();
    }
    return null;
  }, [enableBundleAnalysis, bundleAnalyzer]);

  // Log performance analysis
  const logPerformanceAnalysis = useCallback(() => {
    if (enableMonitoring && isDebugEnabled) {
      console.group(`🔍 Performance Analysis: ${componentName}`);
      debugLog('Performance Metrics:', getPerformanceMetrics());
      if (enableBundleAnalysis) {
        debugLog('Bundle Analysis:', getBundleAnalysis());
      }
      console.groupEnd();
    }
  }, [componentName, enableMonitoring, enableBundleAnalysis, getPerformanceMetrics, getBundleAnalysis]);

  // Cleanup
  useEffect(() => {
    return () => {
      if (debounceTimeoutRef.current) {
        clearTimeout(debounceTimeoutRef.current);
      }
    };
  }, []);

  return {
    createDebouncedFunction,
    getPerformanceMetrics,
    getBundleAnalysis,
    logPerformanceAnalysis
  };
};

/**
 * Hook for lazy loading with performance monitoring
 */
export const useLazyLoading = <T extends React.ComponentType<any>>(
  importFunction: () => Promise<{ default: T }>,
  componentName: string,
  fallback?: React.ReactNode
) => {
  const [Component, setComponent] = React.useState<T | null>(null);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<Error | null>(null);
  const performanceMonitor = useMemo(() => PerformanceMonitor.getInstance(), []);

  const loadComponent = useCallback(async () => {
    if (Component || loading) return;

    setLoading(true);
    setError(null);
    
    const startTime = performance.now();
    
    try {
      const module = await importFunction();
      const endTime = performance.now();
      
      performanceMonitor.recordMetric({
        componentName: `lazy.${componentName}`,
        renderTime: endTime - startTime,
        timestamp: Date.now()
      });
      
      setComponent(() => module.default);
    } catch (err) {
      setError(err as Error);
      console.error(`Failed to load component ${componentName}:`, err);
    } finally {
      setLoading(false);
    }
  }, [Component, loading, componentName, importFunction, performanceMonitor]);

  useEffect(() => {
    loadComponent();
  }, [loadComponent]);

  return {
    Component,
    loading,
    error,
    retry: loadComponent
  };
};
