(function() {
'use strict';
angular.module('analyticsModule').factory('TransactionDataFactory', ['$http', '$log', '$q', function($http, $log, $q) {
var factory = {};
factory.fetchTransactions = function(userId) {
var deferred = $q.defer();
var mockTransactions = [
{transactionId: 'txn1', userId: userId, cardId: 'card1', amount: 150, currency: 'USD', category: 'Food', merchant: 'Restaurant A', transactionDate: '2024-12-01T10:00:00Z', description: 'Dinner', status: 'completed'},
{transactionId: 'txn2', userId: userId, cardId: 'card1', amount: 80, currency: 'USD', category: 'Fuel', merchant: 'Gas Station B', transactionDate: '2024-12-03T08:30:00Z', description: 'Fuel', status: 'completed'},
{transactionId: 'txn3', userId: userId, cardId: 'card2', amount: 200, currency: 'USD', category: 'Shopping', merchant: 'Store C', transactionDate: '2024-12-05T14:00:00Z', description: 'Clothing', status: 'completed'},
{transactionId: 'txn4', userId: userId, cardId: 'card2', amount: 120, currency: 'USD', category: 'Entertainment', merchant: 'Cinema D', transactionDate: '2024-12-07T19:00:00Z', description: 'Movie tickets', status: 'completed'},
{transactionId: 'txn5', userId: userId, cardId: 'card3', amount: 300, currency: 'USD', category: 'Travel', merchant: 'Airline E', transactionDate: '2024-12-10T06:00:00Z', description: 'Flight booking', status: 'completed'},
{transactionId: 'txn6', userId: userId, cardId: 'card1', amount: 50, currency: 'USD', category: 'Utilities', merchant: 'Electric Co', transactionDate: '2024-11-15T12:00:00Z', description: 'Electric bill', status: 'completed'},
{transactionId: 'txn7', userId: userId, cardId: 'card2', amount: 90, currency: 'USD', category: 'Healthcare', merchant: 'Pharmacy F', transactionDate: '2024-11-20T09:00:00Z', description: 'Medicine', status: 'completed'},
{transactionId: 'txn8', userId: userId, cardId: 'card3', amount: 180, currency: 'USD', category: 'Education', merchant: 'Online Course G', transactionDate: '2024-11-25T16:00:00Z', description: 'Course fee', status: 'completed'},
{transactionId: 'txn9', userId: userId, cardId: 'card1', amount: 40, currency: 'USD', category: 'Miscellaneous', merchant: 'Store H', transactionDate: '2024-10-10T11:00:00Z', description: 'Misc items', status: 'completed'},
{transactionId: 'txn10', userId: userId, cardId: 'card2', amount: 250, currency: 'USD', category: 'Food', merchant: 'Restaurant I', transactionDate: '2024-10-15T18:00:00Z', description: 'Dinner party', status: 'completed'}
];
deferred.resolve(mockTransactions);
return deferred.promise;
};
return factory;
}]);
})();