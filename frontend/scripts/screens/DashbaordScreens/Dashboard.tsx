
import React from 'react';
import { View, Text, ActivityIndicator, FlatList, RefreshControl, TouchableOpacity } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { useGetPaymentsQuery } from '../../redux/services/paymentAPI';
import type { Payment } from '../../redux/services/paymentAPI';
import { useNavigation } from '@react-navigation/native';
import { DashboardScreens } from '../../utils/constants';
import { Plus } from 'lucide-react-native';


// Individual Payment Card
const PaymentCard = ({ payment }: { payment: Payment }) => {
  return (
    <View className="bg-white p-4 rounded-xl mb-3">
      <View className="flex-row justify-between items-center">
        <View className="flex-1 mr-3">
          <Text className="text-gray-900 font-bold text-base">
            {payment.recipient}
          </Text>

          <Text className="text-gray-500 text-sm mt-1">
            {payment.description}
          </Text>
        </View>

        <Text className="text-green-600 font-bold text-base">
          ₹{payment.amount.toFixed(2)}
        </Text>
      </View>

      <Text className="text-gray-400 text-xs mt-3">
        {new Date(payment.date).toLocaleDateString()}
      </Text>
    </View>
  );
};

// Dashboard Screen
const Dashboard = () => {

  const navigation = useNavigation<any>();
  const insets = useSafeAreaInsets();

  const { data, isLoading, isError, isFetching, refetch } = useGetPaymentsQuery();

  const payments: Payment[] = data?.data ?? [];

  // List Header
  const renderHeader = () => (
    <View>
      <Text className="text-3xl font-bold text-gray-900">
        PayTracker
      </Text>

      <Text className="text-gray-500 mt-1">
        Welcome back!
      </Text>

      {/* Total Payments Card */}
      <View className="bg-green-600 p-6 rounded-2xl mt-8">
        <Text className="text-green-100 text-base">
          Total Payments
        </Text>

        {isLoading ? (
          <ActivityIndicator
            size="large"
            color="#ffffff"
            style={{ alignSelf: 'flex-start', marginTop: 12 }}
          />
        ) : isError ? (
          <Text className="text-white text-lg mt-3">
            Unable to load
          </Text>
        ) : (
          <Text className="text-white text-3xl font-bold mt-3">
            ₹{(data?.totalAmt ?? 0).toFixed(2)}
          </Text>
        )}
      </View>

      <Text className="text-xl font-bold text-gray-900 mt-8 mb-4">
        Recent Payments
      </Text>

      {/* Loading State */}
      {isLoading && (
        <View className="items-center py-8">
          <ActivityIndicator size="large" color="#16a34a" />

          <Text className="text-gray-500 mt-3">
            Loading payments...
          </Text>
        </View>
      )}

      {/* Error State */}
      {isError && (
        <View className="bg-red-50 p-5 rounded-xl items-center mb-4">
          <Text className="text-red-600 font-semibold">
            Something went wrong
          </Text>

          <Text className="text-red-500 text-center mt-2">
            We couldn't fetch your payments.
          </Text>

          <TouchableOpacity activeOpacity={0.7} onPress={() => void refetch()}>
            <Text className="text-red-700 font-bold mt-4">
              Try Again
            </Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );

  // Empty State
  const renderEmpty = () => {
    if (isLoading || isError) {
      return null;
    }

    return (
      <View className="items-center justify-center py-12">
        <Text className="text-4xl">💸</Text>

        <Text className="text-gray-700 font-semibold text-lg mt-3">
          No payments yet
        </Text>

        <Text className="text-gray-400 text-center mt-2">
          Your recent payment activity will appear here.
        </Text>
      </View>
    );
  };

  // List Footer
  const renderFooter = () => {
    if (isLoading || isError || payments.length === 0) {
      return null;
    }

    return (
      <View className="items-center py-5">
        <Text className="text-gray-400 text-xs">
          You're all caught up!
        </Text>
      </View>
    );
  };

  return (
    <View
  className="flex-1 bg-gray-100"
  style={{
    marginTop: insets.top,
    marginBottom: insets.bottom,
  }}
>
      <FlatList
        className="flex-1"
        contentContainerStyle={{
          padding: 20,
          flexGrow: 1,
          paddingBottom: 50,
        }}
        data={isLoading || isError ? [] : payments}
        keyExtractor={(item: Payment) => item.id}
        renderItem={({ item }) => (
          <PaymentCard payment={item} />
        )}
        ListHeaderComponent={renderHeader}
        ListEmptyComponent={renderEmpty}
        ListFooterComponent={renderFooter}
        refreshControl={
          <RefreshControl
            refreshing={isFetching && !isLoading}
            onRefresh={() => void refetch()}
            colors={['#16a34a']}
          />
        }
        showsVerticalScrollIndicator={false}
      />

      {/* Floating Add Button */}
      <TouchableOpacity
        activeOpacity={0.7}
        onPress={() => navigation.navigate(DashboardScreens.AddPayment)}
        className="absolute bottom-6 right-6 bg-green-600 w-16 h-16 rounded-full items-center justify-center shadow-lg"
        style={{ elevation: 6 }}
      >
        <Plus size={28} color="#ffffff" strokeWidth={2.5} />
      </TouchableOpacity>
    </View>
  );
};

export default Dashboard;
