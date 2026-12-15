(function() {
'use strict';
angular.module('creditCardModule').factory('CardDataFactory', ['$http', '$log', '$q', function($http, $log, $q) {
var factory = {};
factory.fetchCards = function(userId) {
var deferred = $q.defer();
var mockCards = [
{cardId: 'card1', userId: userId, cardNumber: '****1234', cardHolderName: 'John Doe', cardType: 'Visa', issuer: 'Chase', creditLimit: 5000, availableCredit: 3500, outstandingBalance: 1500, expiryDate: '2026-12', isActive: true},
{cardId: 'card2', userId: userId, cardNumber: '****5678', cardHolderName: 'John Doe', cardType: 'MasterCard', issuer: 'Citi', creditLimit: 10000, availableCredit: 7000, outstandingBalance: 3000, expiryDate: '2027-06', isActive: true},
{cardId: 'card3', userId: userId, cardNumber: '****9012', cardHolderName: 'John Doe', cardType: 'Amex', issuer: 'American Express', creditLimit: 15000, availableCredit: 12000, outstandingBalance: 3000, expiryDate: '2028-03', isActive: true}
];
deferred.resolve(mockCards);
return deferred.promise;
};
factory.fetchTransactions = function(cardId) {
var deferred = $q.defer();
var mockTransactions = [
{transactionId: 'txn1', cardId: cardId, amount: 150, category: 'Food', merchant: 'Restaurant A', transactionDate: '2024-12-01', description: 'Dinner', status: 'completed'},
{transactionId: 'txn2', cardId: cardId, amount: 80, category: 'Fuel', merchant: 'Gas Station B', transactionDate: '2024-12-03', description: 'Fuel', status: 'completed'},
{transactionId: 'txn3', cardId: cardId, amount: 200, category: 'Shopping', merchant: 'Store C', transactionDate: '2024-12-05', description: 'Clothing', status: 'completed'},
{transactionId: 'txn4', cardId: cardId, amount: 120, category: 'Entertainment', merchant: 'Cinema D', transactionDate: '2024-12-07', description: 'Movie tickets', status: 'completed'}
];
deferred.resolve(mockTransactions);
return deferred.promise;
};
return factory;
}]);
})();