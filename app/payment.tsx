// school-fee-frontend/app/payment.js

import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Alert, Button, StyleSheet, Text, TextInput, View } from 'react-native';
import client from '../src/api/client'; // *** Verify this path is correct ***

const PaymentScreen = () => {
    // 1. State to hold the user's input amount
    const [amount, setAmount] = useState(''); 
    const [isSubmitting, setIsSubmitting] = useState(false); // State to prevent double-submits
    const router = useRouter();

    // 2. Function to handle the payment submission (the POST logic)
    const handlePayment = async () => {
        const paymentAmount = parseFloat(amount);

        // Basic validation
        if (isNaN(paymentAmount) || paymentAmount <= 0) {
            Alert.alert('Invalid Amount', 'Please enter a valid amount greater than zero.');
            return;
        }

        setIsSubmitting(true);
        try {
            // CRITICAL STEP: POST request to your Spring Boot API
            // The API is expected to handle the POST request at /api/pay (or just /pay)
            const response = await client.post('/pay', {
                // The body payload for the POST request:
                amount: paymentAmount,
                // If your backend requires an ID, you might need to add:
                // studentId: 1 
            });

            // Assuming the backend returns a 200 (OK) on success
            if (response.status === 200) {
                Alert.alert('Success', 'Payment processed successfully! Balance will update.');
                
                // Navigate back to the main screen (index.js) and force a reload.
                // This ensures the GET request in index.js runs again to fetch the NEW balance (e.g., KES 30,000).
                router.replace('/'); 
            } else {
                // Handle non-200 responses if the backend provides helpful status codes
                Alert.alert('Error', 'Payment failed with status: ' + response.status);
            }
        } catch (error) {
            // Catch network errors, timeouts, or API exceptions
            console.error("API Payment Error:", error);
            Alert.alert('Network Error', 'Could not connect to the API or process payment. Check backend logs.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.header}>Enter Payment Amount</Text>
            
            {/* Input field to capture the payment amount */}
            <TextInput
                style={styles.input}
                placeholder="e.g., 15000"
                keyboardType="numeric"
                value={amount}
                onChangeText={setAmount}
                editable={!isSubmitting}
            />

            {/* Button to submit the POST request */}
            <Button 
                title={isSubmitting ? "Processing..." : "Process Payment"} 
                onPress={handlePayment} 
                color="#4CAF50"
                disabled={isSubmitting} 
            />

            <View style={{ marginTop: 10 }}>
                <Button 
                    title="Cancel" 
                    onPress={() => router.back()} 
                    color="gray"
                    disabled={isSubmitting}
                />
            </View>
        </View>
    );
};

export default PaymentScreen;

// --- Styles remain the same for basic appearance ---
const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
        backgroundColor: '#f5f5f5',
    },
    header: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 30,
    },
    input: {
        height: 50,
        width: '80%',
        borderColor: '#ccc',
        borderWidth: 1,
        borderRadius: 5,
        paddingHorizontal: 15,
        marginBottom: 20,
        backgroundColor: '#fff',
        textAlign: 'center',
        fontSize: 18,
    }
});