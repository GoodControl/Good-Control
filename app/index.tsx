// school-fee-frontend/app/index.tsx

import { Link, useFocusEffect } from 'expo-router';
import React, { useCallback, useState } from 'react';
import { ActivityIndicator, Alert, Button, StyleSheet, Text, View } from 'react-native';
import client from '../src/api/client';

// Define the required structure of the data coming from the Spring Boot API
interface Invoice {
    studentId: number;
    balance: number;
    status: 'PENDING' | 'PARTIALLY_PAID' | 'PAID';
}

const InvoiceDetailsScreen = () => {
    // CRITICAL FIX: Explicitly define types for useState
    const [invoice, setInvoice] = useState<Invoice | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null); // State can be string (error message) or null
    
    const fetchInvoice = async () => {
        setLoading(true);
        setError(null);
        try {
            // Updated port to 8081 for the client
            const response = await client.get('/invoice/1');
            setInvoice(response.data);
            
        } catch (err) {
            console.error("API Fetch Error:", err);
            Alert.alert("Connection Error", "Could not connect to the API. Check Firewall, CORS, and IP in client.js.");
            // LINE 27 FIX: Now setting a string is valid
            setError("Failed to fetch invoice. Check network, Firewall, and CORS settings."); 
        } finally {
            setLoading(false);
        }
    };

    useFocusEffect(
        useCallback(() => {
            fetchInvoice();
            return () => {}; 
        }, [])
    );

    if (loading) {
        return (
            <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color="#0000ff" />
                <Text style={styles.status}>Loading Invoice...</Text>
            </View>
        );
    }

    if (error || !invoice) {
        return (
            <View style={styles.loadingContainer}>
                <Text style={styles.errorText}>Error loading data. Status: {error}</Text>
                <Button title="Retry Connection" onPress={fetchInvoice} />
            </View>
        );
    }

    // --- Invoice Display Logic ---
    const formattedBalance = invoice.balance ? `KES ${invoice.balance.toFixed(2)}` : 'N/A';
    const statusColor = invoice.status === 'PENDING' ? '#f44336' : (
                         invoice.status === 'PARTIALLY_PAID' ? '#ff9800' : '#4CAF50');

    return (
        <View style={styles.container}>
            <Text style={styles.title}>School Fees Portal</Text>
            
            <View style={styles.card}>
                <Text style={styles.label}>Current Balance:</Text>
                <Text style={styles.balanceValue}>{formattedBalance}</Text>
            </View>

            <View style={styles.card}>
                <Text style={styles.label}>Payment Status:</Text>
                <Text style={[styles.statusValue, { color: statusColor }]}>
                    {invoice.status || 'N/A'}
                </Text>
            </View>

            <View style={styles.buttonContainer}>
                <Link href="/payment" asChild>
                    <Button 
                        title="Make a Payment" 
                        color="#4CAF50" 
                        disabled={invoice.status === 'PAID'}
                    />
                </Link>
            </View>
        </View>
    );
};

export default InvoiceDetailsScreen;

// --- Styles remain the same for basic appearance ---
const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: '#f9f9f9',
    },
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        marginBottom: 30,
        textAlign: 'center',
        color: '#333',
    },
    card: {
        backgroundColor: '#fff',
        padding: 15,
        borderRadius: 8,
        marginBottom: 15,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 2,
    },
    label: {
        fontSize: 14,
        color: '#555',
        marginBottom: 5,
    },
    balanceValue: {
        fontSize: 24,
        fontWeight: '700',
        color: '#007BFF',
    },
    statusValue: {
        fontSize: 18,
        fontWeight: 'bold',
    },
    buttonContainer: {
        marginTop: 40,
        width: '100%',
    },
    errorText: {
        color: 'red',
        fontSize: 16,
        textAlign: 'center',
        marginBottom: 10,
    },
    status: {
        marginTop: 10,
        fontSize: 16,
    }
});