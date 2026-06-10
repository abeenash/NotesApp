import { Ionicons } from '@expo/vector-icons';
import React, { createContext, useCallback, useContext, useState } from 'react';
import { Text, View } from 'react-native';

type ToastType = 'success' | 'error' | 'info';

interface ToastContextType {
    showToast: (message: string, type?: ToastType) => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export const ToastProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [toast, setToast] = useState<{ message: string; type: ToastType } | null>(null);

    const showToast = useCallback((message: string, type: ToastType = 'success') => {
        setToast({ message, type });
        setTimeout(() => setToast(null), 2500);
    }, []);

    const getIconConfig = (type: ToastType): { name: keyof typeof Ionicons.photoSizeMapping; color: string } => {
        switch (type) {
            case 'success':
                return { name: 'checkmark-circle', color: '#22c55e' };
            case 'error':
                return { name: 'alert-circle', color: '#ef4444' };
            case 'info':
            default:
                return { name: 'information-circle', color: '#3b82f6' };
        }
    };

    const iconConfig = toast ? getIconConfig(toast.type) : null;

    return (
        <ToastContext.Provider value={{ showToast }}>
            {children}
            {toast && iconConfig && (
                <View className="absolute top-12 left-5 right-5 z-50 rounded-xl p-4 shadow-lg flex-row items-center bg-zinc-900 border border-zinc-800">
                    <View className="mr-3">
                        <Ionicons
                            name={iconConfig.name}
                            size={22}
                            color={iconConfig.color}
                        />
                    </View>
                    <Text className="text-white font-medium text-sm flex-1">
                        {toast.message}
                    </Text>
                </View>
            )}
        </ToastContext.Provider>
    );
};

export const useToast = () => {
    const context = useContext(ToastContext);
    if (!context) throw new Error('useToast must be wrapped inside a global ToastProvider');
    return context;
};