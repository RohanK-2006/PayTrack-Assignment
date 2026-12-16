
import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

type SnackbarType = 'success' | 'error' | 'warning' | 'info';

interface SnackbarMessage {
  message: string;
  type: SnackbarType;
}

interface SnackbarContextType {
  showSnackbar: (message: string, type?: SnackbarType) => void;
}

const SnackbarContext = createContext<SnackbarContextType | undefined>(
  undefined,
);

export const useSnackbar = () => {
  const context = useContext(SnackbarContext);

  if (!context) {
    throw new Error('useSnackbar must be used within SnackbarProvider');
  }

  return context;
};

export const SnackbarProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [snackbar, setSnackbar] = useState<SnackbarMessage | null>(null);
  const insets = useSafeAreaInsets();

  const showSnackbar = useCallback(
    (message: string, type: SnackbarType = 'info') => {
      setSnackbar({ message, type });
    },
    [],
  );

  const dismissSnackbar = () => setSnackbar(null);

  useEffect(() => {
    if (!snackbar) return;

    const timer = setTimeout(() => {
      setSnackbar(null);
    }, 3000);

    return () => clearTimeout(timer);
  }, [snackbar]);

  const backgroundColors: Record<SnackbarType, string> = {
    success: '#15803d',
    error: '#dc2626',
    warning: '#d97706',
    info: '#374151',
  };

  return (
    <SnackbarContext.Provider value={{ showSnackbar }}>
      <View style={styles.container}>
        {children}

        {snackbar && (
          <View
            style={[
              styles.snackbar,
              {
                backgroundColor: backgroundColors[snackbar.type],
                bottom: insets.bottom + 16,
              },
            ]}
          >
            <Text style={styles.message}>{snackbar.message}</Text>

            <Pressable onPress={dismissSnackbar} hitSlop={10}>
              <Text style={styles.dismiss}>✕</Text>
            </Pressable>
          </View>
        )}
      </View>
    </SnackbarContext.Provider>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  snackbar: {
    position: 'absolute',
    left: 20,
    right: 20,
    minHeight: 55,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    elevation: 8,
  },
  message: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '500',
    flex: 1,
    marginRight: 12,
  },
  dismiss: {
    color: '#ffffff',
    fontSize: 17,
    fontWeight: 'bold',
  },
});
