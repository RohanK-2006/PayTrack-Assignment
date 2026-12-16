import React, { useState } from 'react';
import { View, ScrollView, Text, TextInput, ActivityIndicator, Keyboard, KeyboardAvoidingView, Platform, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { useAddPaymentMutation } from '../../redux/services/paymentAPI';
import { useSnackbar } from '../../GlobalComponents/Snackbar';
import { ArrowLeft } from 'lucide-react-native';

const AddPayment = () => {
  const navigation = useNavigation();
  const { showSnackbar } = useSnackbar();

  const [recipient, setRecipient] = useState('');
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');

  const [addPayment, { isLoading }] = useAddPaymentMutation();

  const handleSubmit = async () => {
    const numericAmount = Number(amount);

    if (!recipient.trim() || !amount.trim() || !description.trim()) {
      showSnackbar('Please fill in all fields.', 'warning');
      return;
    }

    if (!Number.isFinite(numericAmount) || numericAmount <= 0) {
      showSnackbar('Enter a valid amount greater than zero.', 'warning');
      return;
    }

    try {
      Keyboard.dismiss();

      await addPayment({
        recipient: recipient.trim(),
        amount: numericAmount,
        description: description.trim(),
      }).unwrap();

      showSnackbar('Payment added successfully!', 'success');
      navigation.goBack();
    } catch (error) {
      showSnackbar('Unable to add payment. Please try again.', 'error');
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-gray-100">
      <KeyboardAvoidingView
        className="flex-1"
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={0}
      >
        <View className="flex-1">
          <ScrollView
            className="flex-1"
            contentContainerStyle={{
              padding: 20,
              paddingBottom: 60,
              flexGrow: 1,
            }}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            {/* Header */}
            <View className="flex-row items-center mb-6">
              <TouchableOpacity
                activeOpacity={0.7}
                onPress={() => navigation.goBack()}
                className="w-11 h-11 bg-white rounded-xl items-center justify-center mr-4"
                style={{ elevation: 2 }}
              >
                <ArrowLeft size={24} color="#111827" />
              </TouchableOpacity>

              <View className="flex-1">
                <Text className="text-2xl font-bold text-gray-900">
                  Add Payment
                </Text>
                <Text className="text-gray-500 text-sm mt-1">
                  Enter your payment details.
                </Text>
              </View>
            </View>

            {/* Form */}
            <View className="bg-white rounded-2xl p-5 mt-8">

              <Text className="text-gray-800 font-semibold mb-2">
                Recipient
              </Text>

              <TextInput
                value={recipient}
                onChangeText={setRecipient}
                placeholder="Enter recipient name"
                placeholderTextColor="#9ca3af"
                returnKeyType="next"
                className="bg-gray-50 border border-gray-200 rounded-xl px-4 py-4 text-gray-900 mb-5"
              />

              <Text className="text-gray-800 font-semibold mb-2">
                Amount (₹)
              </Text>

              <TextInput
                value={amount}
                onChangeText={setAmount}
                placeholder="Enter amount"
                placeholderTextColor="#9ca3af"
                keyboardType="decimal-pad"
                returnKeyType="next"
                className="bg-gray-50 border border-gray-200 rounded-xl px-4 py-4 text-gray-900 mb-5"
              />

              <Text className="text-gray-800 font-semibold mb-2">
                Description
              </Text>

              <TextInput
                value={description}
                onChangeText={setDescription}
                placeholder="What is this payment for?"
                placeholderTextColor="#9ca3af"
                multiline
                numberOfLines={4}
                textAlignVertical="top"
                className="bg-gray-50 border border-gray-200 rounded-xl px-4 py-4 text-gray-900 min-h-28"
              />

              <TouchableOpacity
              activeOpacity={0.7}
                onPress={handleSubmit}
                disabled={isLoading}
                className={`mt-8 rounded-xl py-4 items-center ${
                  isLoading ? 'bg-green-400' : 'bg-green-600'
                }`}
              >
                {isLoading ? (
                  <ActivityIndicator color="#ffffff" />
                ) : (
                  <Text className="text-white font-bold text-base">
                    Add Payment
                  </Text>
                )}
              </TouchableOpacity>
            </View>
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default AddPayment;
