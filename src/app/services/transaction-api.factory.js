(function() {
'use strict';
angular.module('creditCardApp').factory('TransactionAPI', ['$http', '$q', TransactionAPIFactory]);
function TransactionAPIFactory($http, $q) {
var mockTransactions = [
{transactionId: 'TXN-001', cardId: 'CARD-001', cardName: 'Visa Platinum', date: new Date('2024-01-25'), merchant: 'Amazon.com', amount: 150.75, currency: 'USD', status: 'Posted', category: 'Shopping', description: 'Online purchase'},
{transactionId: 'TXN-002', cardId: 'CARD-001', cardName: 'Visa Platinum', date: new Date('2024-01-24'), merchant: 'Shell Gas Station', amount: 65.00, currency: 'USD', status: 'Posted', category: 'Fuel', description: 'Fuel purchase'},
{transactionId: 'TXN-003', cardId: 'CARD-002', cardName: 'MasterCard Gold', date: new Date('2024-01-23'), merchant: 'Starbucks', amount: 12.50, currency: 'USD', status: 'Posted', category: 'Food & Dining', description: 'Coffee'},
{transactionId: 'TXN-004', cardId: 'CARD-002', cardName: 'MasterCard Gold', date: new Date('2024-01-22'), merchant: 'Walmart', amount: 220.00, currency: 'USD', status: 'Posted', category: 'Shopping', description: 'Groceries'},
{transactionId: 'TXN-005', cardId: 'CARD-003', cardName: 'Amex Blue', date: new Date('2024-01-21'), merchant: 'Delta Airlines', amount: 450.00, currency: 'USD', status: 'Posted', category: 'Travel', description: 'Flight booking'},
{transactionId: 'TXN-006', cardId: 'CARD-003', cardName: 'Amex Blue', date: new Date('2024-01-20'), merchant: 'Netflix', amount: 15.99, currency: 'USD', status: 'Posted', category: 'Entertainment', description: 'Subscription'},
{transactionId: 'TXN-007', cardId: 'CARD-001', cardName: 'Visa Platinum', date: new Date('2024-01-19'), merchant: 'Electric Company', amount: 125.00, currency: 'USD', status: 'Posted', category: 'Utilities', description: 'Monthly bill'},
{transactionId: 'TXN-008', cardId: 'CARD-002', cardName: 'MasterCard Gold', date: new Date('2024-01-18'), merchant: 'CVS Pharmacy', amount: 45.30, currency: 'USD', status: 'Posted', category: 'Healthcare', description: 'Medication'},
{transactionId: 'TXN-009', cardId: 'CARD-003', cardName: 'Amex Blue', date: new Date('2024-01-17'), merchant: 'Coursera', amount: 49.00, currency: 'USD', status: 'Posted', category: 'Education', description: 'Online course'},
{transactionId: 'TXN-010', cardId: 'CARD-001', cardName: 'Visa Platinum', date: new Date('2024-01-16'), merchant: 'Target', amount: 85.20, currency: 'USD', status: 'Posted', category: 'Miscellaneous', description: 'General purchase'},
{transactionId: 'TXN-011', cardId: 'CARD-002', cardName: 'MasterCard Gold', date: new Date('2023-12-28'), merchant: 'Restaurant', amount: 95.00, currency: 'USD', status: 'Posted', category: 'Food & Dining', description: 'Dinner'},
{transactionId: 'TXN-012', cardId: 'CARD-003', cardName: 'Amex Blue', date: new Date('2023-12-25'), merchant: 'Best Buy', amount: 320.00, currency: 'USD', status: 'Posted', category: 'Shopping', description: 'Electronics'},
{transactionId: 'TXN-013', cardId: 'CARD-001', cardName: 'Visa Platinum', date: new Date('2023-12-20'), merchant: 'Chevron', amount: 70.00, currency: 'USD', status: 'Posted', category: 'Fuel', description: 'Fuel'},
{transactionId: 'TXN-014', cardId: 'CARD-002', cardName: 'MasterCard Gold', date: new Date('2023-11-15'), merchant: 'Uber', amount: 35.50, currency: 'USD', status: 'Posted', category: 'Travel', description: 'Ride'},
{transactionId: 'TXN-015', cardId: 'CARD-003', cardName: 'Amex Blue', date: new Date('2023-11-10'), merchant: 'Spotify', amount: 9.99, currency: 'USD', status: 'Posted', category: 'Entertainment', description: 'Subscription'}
];
return {
getTransactions: function() {
var deferred = $q.defer();
setTimeout(function() {
deferred.resolve(angular.copy(mockTransactions));
}, 300);
return deferred.promise;
}
};
}
})();