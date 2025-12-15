// school-fee-frontend/src/screens/InvoiceScreen.js
import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, StyleSheet, ActivityIndicator, FlatList, TouchableOpacity } from 'react-native';
import feesApi from '../api/fees';
import { useFocusEffect } from '@react-navigation/native';

export default function InvoiceScreen({ navigation }) {
    const [invoice, setInvoice] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Dependency Injection Example: The API logic is separated into feesApi.
    // Use Effect Hook Example: This runs on component load.
    const fetchInvoice = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            // Mandatory Deliverable 2: API Integration using Axios (via feesApi)
            const response = await feesApi.getInvoice(1); // Hardcoded studentId: 1
            if (response.status === 200 && response.data) {
                setInvoice(response.data);
            } else {
                setError("No invoice found or status error.");
            }
        } catch (err) {
            console.error("API Error:", err);
            // Mandatory Deliverable 3: Proper Error Handling (Network/Connection Error)
            setError("Network Error: Is the Spring Boot Backend running and BASE_URL correct (10.0.2.2:8080)?");
        } finally {
            setLoading(false);
        }
    }, []);

    // Use useFocusEffect to refresh data whenever this screen becomes active
    useFocusEffect(
        useCallback(() => {
            fetchInvoice();
            return () => {};
        }, [fetchInvoice])
    );
    
    // ... (rest of the component and styles for rendering)

    if (loading) {
        return <View style={styles.center}><ActivityIndicator size="large" color="#007AFF" /></View>;
    }

    if (error) {
        return <View style={styles.center}><Text style={styles.errorText}>{error}</Text></View>;
    }

    // Component to display a single invoice (if available)
    const renderInvoice = ({ item }) => (
        <TouchableOpacity 
            style={styles.card}
            onPress={() => navigation.navigate('Payment', { invoice: item })}
        >
            <Text style={styles.termText}>Term: {item.term}</Text>
            <Text style={styles.statusText(item.status)}>{item.status}</Text>
            <Text style={styles.balanceLabel}>Outstanding Balance:</Text>
            <Text style={styles.balanceText}>KES {parseFloat(item.balance).toFixed(2)}</Text>
            <Text style={styles.studentName}>
                Student: {item.student.firstName} {item.student.lastName} (ADM{item.student.admissionNumber})
            </Text>
        </TouchableOpacity>
    );

    return (
        <View style={styles.container}>
            <Text style={styles.header}>School Fees Portal</Text>
            <FlatList
                data={invoice ? [invoice] : []}
                renderItem={renderInvoice}
                keyExtractor={item => item.id.toString()}
                ListEmptyComponent={<Text style={styles.emptyText}>No current invoices found.</Text>}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 20, backgroundColor: '#f0f4f7' },
    center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    header: { fontSize: 28, fontWeight: 'bold', marginBottom: 20, color: '#1E3A8A' },
    card: {
        backgroundColor: '#fff',
        borderRadius: 10,
        padding: 20,
        marginBottom: 15,
        elevation: 5,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
    },
    termText: { fontSize: 18, fontWeight: '600', color: '#4B5563' },
    statusText: (status) => ({
        fontSize: 16,
        fontWeight: 'bold',
        marginTop: 5,
        color: status === 'PAID' ? '#059669' : status === 'PARTIALLY_PAID' ? '#D97706' : '#DC2626',
    }),
    balanceLabel: { fontSize: 14, color: '#6B7280', marginTop: 10 },
    balanceText: { fontSize: 36, fontWeight: 'bold', color: '#10B981', marginTop: 5 },
    studentName: { fontSize: 14, color: '#6B7280', marginTop: 10 },
    errorText: { color: 'red', fontSize: 18, textAlign: 'center' },
    emptyText: { color: '#6B7280', fontSize: 16, textAlign: 'center' },
});