"use client";

import { Provider } from "react-redux";
import { store } from "@/store";
import { ThemeProvider } from "@/components/theme";
import {
  LoadingProvider,
  QueryProvider,
  ToastsProvider,
  TopLoaderProvider,
} from "@/components/providers";

export function ClientProviders({ children }: { children: React.ReactNode }) {
  return (
    <Provider store={store()}>
      <QueryProvider>
        <LoadingProvider>
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
            <ToastsProvider position="top-right" richColors closeButton />
            <TopLoaderProvider />
            {children}
          </ThemeProvider>
        </LoadingProvider>
      </QueryProvider>
    </Provider>
  );
}
