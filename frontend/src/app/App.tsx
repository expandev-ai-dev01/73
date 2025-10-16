import React, { Suspense } from 'react';
import { AppProviders } from './providers';
import { AppRouter } from './router';
import { ErrorBoundary } from '@/core/components/ErrorBoundary/main';
import { LoadingSpinner } from '@/core/components/LoadingSpinner/main';

export const App = () => {
  return (
    <AppProviders>
      <ErrorBoundary>
        <Suspense fallback={<LoadingSpinner />}>
          <AppRouter />
        </Suspense>
      </ErrorBoundary>
    </AppProviders>
  );
};

export default App;
