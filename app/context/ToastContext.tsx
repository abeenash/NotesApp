import { Ionicons } from '@expo/vector-icons'; // Import Ionicons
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
        // Automatically dismiss the flash message banner after 2.5 seconds
        setTimeout(() => setToast(null), 2500);
    }, []);

    // Helper configuration object to determine the specific icon name and its Tailwind color
    const getIconConfig = (type: ToastType): { name: keyof typeof Ionicons.photoSizeMapping; color: string } => {
        switch (type) {
            case 'success':
                return { name: 'checkmark-circle', color: '#22c55e' }; // Green
            case 'error':
                return { name: 'alert-circle', color: '#ef4444' };     // Red
            case 'info':
            default:
                return { name: 'information-circle', color: '#3b82f6' }; // Blue
        }
    };

    const iconConfig = toast ? getIconConfig(toast.type) : null;

    return (
        <ToastContext.Provider value={{ showToast }}>
            {children}
            {toast && iconConfig && (
                <View className="absolute top-12 left-5 right-5 z-50 rounded-xl p-4 shadow-lg flex-row items-center bg-zinc-900 border border-zinc-800">
                    
                    {/* Native Vector Icon Element */}
                    <View className="mr-3">
                        <Ionicons 
                            name={iconConfig.name} 
                            size={22} 
                            color={iconConfig.color} 
                        />
                    </View>

                    {/* Notification Body Text */}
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