(function() {
'use strict';
angular.module('creditCardApp').factory('TransactionDataFactory', ['$resource', '$http', '$q', function($resource, $http, $q) {
var mockTransactions = [
{transactionId: 'txn-001', userId: 'user-001', cardId: 'card-001', merchantName: 'Starbucks', merchantCategoryCode: '5814', amount: 450, transactionDate: '2024-01-10', category: 'Food & Dining', description: 'Coffee'},
{transactionId: 'txn-002', userId: 'user-001', cardId: 'card-001', merchantName: 'Shell Fuel', merchantCategoryCode: '5541', amount: 2500, transactionDate: '2024-01-12', category: 'Fuel', description: 'Fuel'},
{transactionId: 'txn-003', userId: 'user-001', cardId: 'card-002', merchantName: 'Amazon', merchantCategoryCode: '5311', amount: 5000, transactionDate: '2024-01-15', category: 'Shopping', description: 'Electronics'},
{transactionId: 'txn-004', userId: 'user-001', cardId: 'card-003', merchantName: 'Airline Booking', merchantCategoryCode: '4511', amount: 15000, transactionDate: '2024-02-05', category: 'Travel', description: 'Flight Tickets'},
{transactionId: 'txn-005', userId: 'user-001', cardId: 'card-001', merchantName: 'Netflix', merchantCategoryCode: '7832', amount: 800, transactionDate: '2024-02-10', category: 'Entertainment', description: 'Subscription'},
{transactionId: 'txn-006', userId: 'user-001', cardId: 'card-002', merchantName: 'Electricity Bill', merchantCategoryCode: '4900', amount: 1200, transactionDate: '2024-03-01', category: 'Utilities', description: 'Utility Payment'},
{transactionId: 'txn-007', userId: 'user-001', cardId: 'card-003', merchantName: 'Hospital', merchantCategoryCode: '8011', amount: 3000, transactionDate: '2024-03-15', category: 'Healthcare', description: 'Medical Consultation'},
{transactionId: 'txn-008', userId: 'user-001', cardId: 'card-001', merchantName: 'University', merchantCategoryCode: '8220', amount: 25000, transactionDate: '2024-04-01', category: 'Education', description: 'Tuition Fee'},
{transactionId: 'txn-009', userId: 'user-001', cardId: 'card-002', merchantName: 'Unknown Merchant', merchantCategoryCode: '9999', amount: 1500, transactionDate: '2024-04-10', category: 'Miscellaneous', description: 'Other'},
{transactionId: 'txn-010', userId: 'user-001', cardId: 'card-001', merchantName: 'Restaurant', merchantCategoryCode: '5812', amount: 2200, transactionDate: '2024-05-05', category: 'Food & Dining', description: 'Dinner'},
{transactionId: 'txn-011', userId: 'user-001', cardId: 'card-003', merchantName: 'Mall Shopping', merchantCategoryCode: '5651', amount: 8000, transactionDate: '2024-06-12', category: 'Shopping', description: 'Clothing'},
{transactionId: 'txn-012', userId: 'user-001', cardId: 'card-002', merchantName: 'Gas Station', merchantCategoryCode: '5542', amount: 3000, transactionDate: '2024-07-08', category: 'Fuel', description: 'Fuel'},
{transactionId: 'txn-013', userId: 'user-001', cardId: 'card-001', merchantName: 'Hotel Booking', merchantCategoryCode: '3000', amount: 12000, transactionDate: '2024-08-15', category: 'Travel', description: 'Hotel Stay'},
{transactionId: 'txn-014', userId: 'user-001', cardId: 'card-003', merchantName: 'Cinema', merchantCategoryCode: '7929', amount: 1000, transactionDate: '2024-09-20', category: 'Entertainment', description: 'Movie Tickets'},
{transactionId: 'txn-015', userId: 'user-001', cardId: 'card-002', merchantName: 'Water Bill', merchantCategoryCode: '4814', amount: 500, transactionDate: '2024-10-05', category: 'Utilities', description: 'Utility Payment'},
{transactionId: 'txn-016', userId: 'user-001', cardId: 'card-001', merchantName: 'Pharmacy', merchantCategoryCode: '8021', amount: 1800, transactionDate: '2024-11-10', category: 'Healthcare', description: 'Medicines'},
{transactionId: 'txn-017', userId: 'user-001', cardId: 'card-003', merchantName: 'Online Course', merchantCategoryCode: '8211', amount: 5000, transactionDate: '2024-12-01', category: 'Education', description: 'Course Fee'},
{transactionId: 'txn-018', userId: 'user-001', cardId: 'card-002', merchantName: 'Grocery Store', merchantCategoryCode: '5411', amount: 3500, transactionDate: '2024-12-15', category: 'Food & Dining', description: 'Groceries'}
];
return {
getTransactions: function(userId, dateRange) {
var deferred = $q.defer();
$http.get('/api/transactions', {
params: {userId: userId, startDate: dateRange.startDate, endDate: dateRange.endDate}
}).then(function(response) {
deferred.resolve(response.data);
}, function(error) {
deferred.resolve(mockTransactions);
});
return deferred.promise;
}
};
}]);
})();