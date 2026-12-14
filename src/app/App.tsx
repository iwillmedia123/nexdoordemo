import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import {
  ThemeProvider,
  NotificationProvider,
  GlobalErrorBoundary,
  TanStackQueryProvider,
  UIInfrastructureProvider,
  AuthProvider,
} from '../providers';
import { AppRouter } from '../routes/AppRouter';

export const App: React.FC = () => {
  return (
    <ThemeProvider defaultTheme="dark">
      <NotificationProvider>
        <GlobalErrorBoundary>
          <TanStackQueryProvider>
            <UIInfrastructureProvider>
              <AuthProvider>
                <BrowserRouter>
                  <AppRouter />
                </BrowserRouter>
              </AuthProvider>
            </UIInfrastructureProvider>
          </TanStackQueryProvider>
        </GlobalErrorBoundary>
      </NotificationProvider>
    </ThemeProvider>
  );
};

export default App;
