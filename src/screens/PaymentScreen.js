// school-fee-frontend/src/screens/PaymentScreen.js
import React, { useState } from 'react';
import { 
    View, 
    Text, 
    StyleSheet, 
    TextInput, 
    TouchableOpacity, 
    Alert, 
    KeyboardAvoidingView, 
    ScrollView,
    Platform // Needed for KeyboardAvoidingView
} from 'react-native';
import feesApi from '../api/fees'; 
import { useRoute } from '@react-navigation/native';

// Functional component using hooks
export default function PaymentScreen({ navigation }) {
    // UseState Hook Example: for state management
    const route = useRoute();
    const { invoice } = route.params;

    const [amount, setAmount] = useState('');
    const [transactionRef, setTransactionRef] = useState('');
    const [loading, setLoading] = useState(false);
    const [paymentStatus, setPaymentStatus] = useState(null);

    const currentBalance = parseFloat(invoice.balance);

    // Mandatory Deliverable 2: API Integration using Axios (via feesApi)
    const handlePayment = async () => {
        if (!amount || !transactionRef) {
            Alert.alert("Missing Fields", "Please enter both the payment amount and the transaction reference.");
            return;
        }

        const paymentAmount = parseFloat(amount);
        if (isNaN(paymentAmount) || paymentAmount <= 0) {
            Alert.alert("Invalid Amount", "Please enter a valid amount greater than zero.");
            return;
        }
        if (paymentAmount > currentBalance) {
             Alert.alert("Amount Exceeded", `The payment amount cannot exceed the outstanding balance of KES ${currentBalance.toFixed(2)}.`);
             return;
        }

        setLoading(true);
        setPaymentStatus(null); 

        const paymentData = {
            admissionNumber: invoice.student.admissionNumber, 
            amount: paymentAmount,
            transactionRef: transactionRef.toUpperCase(),
        };

        try {
            const response = await feesApi.processPayment(paymentData);

            if (response.status === 200) {
                // Success: Backend returned the updated invoice
                setPaymentStatus(`Success! Payment of KES ${paymentAmount.toFixed(2)} processed.`);
                Alert.alert(
                    "Payment Successful", 
                    `Invoice balance updated to KES ${response.data.balance.toFixed(2)}.`,
                    [
                        { 
                            text: "OK", 
                            // Go back and force a refresh using navigation params (Deliverable 3)
                            onPress: () => navigation.navigate('Invoices') 
                        }
                    ]
                );
            } else {
                 setPaymentStatus("Payment failed: Server error.");
            }
        } catch (error) {
            console.error("Payment API Error:", error.response || error);
            // Mandatory Deliverable 3: Proper Error Handling
            const errorMessage = error.response && error.response.data 
                ? error.response.data 
                : "A network error occurred or payment failed unexpectedly.";
                
            setPaymentStatus(`Payment failed: ${errorMessage}`);
            Alert.alert("Payment Failed", errorMessage);
        } finally {
            setLoading(false);
        }
    };

    return (
        <KeyboardAvoidingView 
            style={{ flex: 1 }} 
            behavior={Platform.OS === "ios" ? "padding" : "height"}
        >
            <ScrollView style={styles.container}>
                <Text style={styles.header}>Invoice Details</Text>
                {/* ... (Styling and layout from previous steps) ... */}
                <View style={styles.detailCard}>
                    <Text style={styles.detailText}>Term: {invoice.term}</Text>
                    <Text style={styles.detailText}>Due Date: {invoice.dueDate}</Text>
                    <Text style={styles.balanceText}>Outstanding Balance:</Text>
                    <Text style={styles.balanceAmount}>KES {currentBalance.toFixed(2)}</Text>
                </View>

                <Text style={styles.formTitle}>Make Payment (Kenyan Context)</Text>

                {/* Input Fields and Button ... */}
                <TextInput
                    style={styles.input}
                    placeholder="Enter Amount to Pay (e.g., 15000)"
                    keyboardType="numeric"
                    value={amount}
                    onChangeText={setAmount}
                    editable={!loading}
                />
                <TextInput
                    style={styles.input}
                    placeholder="MPESA Transaction Reference (e.g., NJK89TYU)"
                    maxLength={20}
                    value={transactionRef}
                    onChangeText={setTransactionRef}
                    editable={!loading}
                />

                {/* Submit Button */}
                <TouchableOpacity 
                    style={[styles.payButton, loading && styles.payButtonDisabled]}
                    onPress={handlePayment}
                    disabled={loading || currentBalance === 0}
                >
                    <Text style={styles.payButtonText}>
                        {loading ? 'Processing...' : 'Submit Payment'}
                    </Text>
                </TouchableOpacity>

                {/* Payment Status Message */}
                {paymentStatus && (
                    <Text style={[styles.statusMessage, paymentStatus.includes("Success") ? styles.success : styles.error]}>
                        {paymentStatus}
                    </Text>
                )}
            </ScrollView>
        </KeyboardAvoidingView>
    );
}

// ... (Styles)
const styles = StyleSheet.create({
    container: { flex: 1, padding: 20, backgroundColor: '#f0f4f7' },
    header: { fontSize: 24, fontWeight: 'bold', marginBottom: 15, color: '#1E3A8A' },
    detailCard: {
        backgroundColor: '#fff',
        borderRadius: 8,
        padding: 15,
        marginBottom: 20,
        elevation: 3,
    },
    detailText: { fontSize: 16, color: '#666', marginBottom: 5 },
    balanceText: { fontSize: 18, fontWeight: '600', color: '#333', marginTop: 10 },
    balanceAmount: { fontSize: 32, fontWeight: 'bold', color: '#D97706', marginBottom: 10 },
    formTitle: { fontSize: 20, fontWeight: 'bold', marginBottom: 10, color: '#333' },
    input: {
        backgroundColor: '#fff',
        padding: 15,
        borderRadius: 5,
        borderWidth: 1,
        borderColor: '#ddd',
        marginBottom: 15,
        fontSize: 16,
    },
    payButton: {
        backgroundColor: '#4CAF50',
        padding: 15,
        borderRadius: 5,
        alignItems: 'center',
        marginTop: 10,
    },
    payButtonDisabled: {
        backgroundColor: '#A5D6A7',
    },
    payButtonText: {
        color: 'white',
        fontSize: 18,
        fontWeight: 'bold',
    },
    statusMessage: {
        marginTop: 20,
        padding: 10,
        borderRadius: 5,
        textAlign: 'center',
        fontWeight: 'bold',
    },
    success: { backgroundColor: '#E8F5E9', color: '#2E7D32' },
    error: { backgroundColor: '#FFEBEE', color: '#C62828' }
});