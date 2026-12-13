(function() {
'use strict';
angular.module('creditCardApp').factory('TransactionService', ['$http', '$q', 'API_CONFIG', TransactionService]);
function TransactionService($http, $q, API_CONFIG) {
var mockTransactions = [{transactionId: 'TXN001', cardId: 'CC001', amount: 2500, date: new Date('2024-12-05'), category: 'Food & Dining', merchant: 'Restaurant ABC', description: 'Dinner'}, {transactionId: 'TXN002', cardId: 'CC001', amount: 1500, date: new Date('2024-12-10'), category: 'Fuel', merchant: 'Gas Station XYZ', description: 'Fuel'}, {transactionId: 'TXN003', cardId: 'CC001', amount: 5000, date: new Date('2024-12-15'), category: 'Shopping', merchant: 'Mall Store', description: 'Clothing'}, {transactionId: 'TXN004', cardId: 'CC002', amount: 3000, date: new Date('2024-12-08'), category: 'Travel', merchant: 'Airline', description: 'Flight ticket'}, {transactionId: 'TXN005', cardId: 'CC002', amount: 2000, date: new Date('2024-12-12'), category: 'Entertainment', merchant: 'Cinema', description: 'Movie tickets'}, {transactionId: 'TXN006', cardId: 'CC003', amount: 1000, date: new Date('2024-12-07'), category: 'Utilities', merchant: 'Electric Company', description: 'Bill payment'}, {transactionId: 'TXN007', cardId: 'CC001', amount: 1200, date: new Date('2024-11-20'), category: 'Healthcare', merchant: 'Pharmacy', description: 'Medicine'}, {transactionId: 'TXN008', cardId: 'CC002', amount: 4000, date: new Date('2024-11-15'), category: 'Education', merchant: 'Online Course', description: 'Course fee'}, {transactionId: 'TXN009', cardId: 'CC003', amount: 800, date: new Date('2024-11-10'), category: 'Miscellaneous', merchant: 'General Store', description: 'Misc items'}, {transactionId: 'TXN010', cardId: 'CC001', amount: 3500, date: new Date('2024-10-25'), category: 'Food & Dining', merchant: 'Restaurant XYZ', description: 'Party'}, {transactionId: 'TXN011', cardId: 'CC002', amount: 2200, date: new Date('2024-10-18'), category: 'Shopping', merchant: 'Electronics Store', description: 'Gadget'}, {transactionId: 'TXN012', cardId: 'CC003', amount: 1800, date: new Date('2024-10-12'), category: 'Fuel', merchant: 'Gas Station ABC', description: 'Fuel'}];
return {getTransactions: getTransactions, getTransactionsByCard: getTransactionsByCard, getTransactionsByDateRange: getTransactionsByDateRange};
function getTransactions() {
return $q.resolve(mockTransactions);
}
function getTransactionsByCard(cardId) {
return getTransactions().then(function(txns) {
return txns.filter(function(t) { return t.cardId === cardId; });
});
}
function getTransactionsByDateRange(from, to) {
return getTransactions().then(function(txns) {
return txns.filter(function(t) {
var txnDate = new Date(t.date);
return txnDate >= from && txnDate <= to;
});
});
}
}
})();