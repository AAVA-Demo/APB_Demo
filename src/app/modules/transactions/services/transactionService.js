(function() {
'use strict';
angular.module('transactionModule').factory('TransactionService', ['$http', '$q', 'API_ENDPOINTS', 'AuthService', function($http, $q, API_ENDPOINTS, AuthService) {
var service = {};
var mockTransactions = [
{transactionId: 'TXN001', cardId: 'CC001', cardName: 'Platinum Rewards', amount: 1250.50, currency: 'USD', category: 'Food & Dining', date: new Date('2024-01-15'), description: 'Restaurant payment', merchantName: 'The Gourmet Bistro', status: 'posted', transactionType: 'debit'},
{transactionId: 'TXN002', cardId: 'CC002', cardName: 'Travel Elite', amount: 3500.00, currency: 'USD', category: 'Travel', date: new Date('2024-01-18'), description: 'Flight booking', merchantName: 'SkyHigh Airlines', status: 'posted', transactionType: 'debit'},
{transactionId: 'TXN003', cardId: 'CC001', cardName: 'Platinum Rewards', amount: 85.75, currency: 'USD', category: 'Fuel', date: new Date('2024-01-20'), description: 'Gas station', merchantName: 'QuickFuel Station', status: 'posted', transactionType: 'debit'},
{transactionId: 'TXN004', cardId: 'CC003', cardName: 'Cashback Plus', amount: 450.00, currency: 'USD', category: 'Shopping', date: new Date('2024-01-22'), description: 'Online shopping', merchantName: 'MegaMart Online', status: 'pending', transactionType: 'debit'},
{transactionId: 'TXN005', cardId: 'CC002', cardName: 'Travel Elite', amount: 125.00, currency: 'USD', category: 'Entertainment', date: new Date('2024-01-25'), description: 'Movie tickets', merchantName: 'CinePlex Theater', status: 'posted', transactionType: 'debit'},
{transactionId: 'TXN006', cardId: 'CC001', cardName: 'Platinum Rewards', amount: 220.30, currency: 'USD', category: 'Utilities', date: new Date('2024-01-28'), description: 'Electric bill', merchantName: 'PowerGrid Utilities', status: 'posted', transactionType: 'debit'},
{transactionId: 'TXN007', cardId: 'CC003', cardName: 'Cashback Plus', amount: 750.00, currency: 'USD', category: 'Healthcare', date: new Date('2024-02-02'), description: 'Medical consultation', merchantName: 'HealthFirst Clinic', status: 'posted', transactionType: 'debit'},
{transactionId: 'TXN008', cardId: 'CC002', cardName: 'Travel Elite', amount: 1800.00, currency: 'USD', category: 'Education', date: new Date('2024-02-05'), description: 'Course enrollment', merchantName: 'LearnPro Academy', status: 'posted', transactionType: 'debit'},
{transactionId: 'TXN009', cardId: 'CC001', cardName: 'Platinum Rewards', amount: 95.50, currency: 'USD', category: 'Miscellaneous', date: new Date('2024-02-08'), description: 'Subscription service', merchantName: 'StreamNow Plus', status: 'pending', transactionType: 'debit'},
{transactionId: 'TXN010', cardId: 'CC003', cardName: 'Cashback Plus', amount: 320.00, currency: 'USD', category: 'Food & Dining', date: new Date('2024-02-10'), description: 'Grocery shopping', merchantName: 'FreshMart Grocery', status: 'posted', transactionType: 'debit'}
];
service.getTransactions = function(page, pageSize) {
var start = (page - 1) * pageSize;
var end = start + pageSize;
var paginatedData = mockTransactions.slice(start, end);
return $q.resolve({transactions: paginatedData, totalRecords: mockTransactions.length, currentPage: page, pageSize: pageSize, totalPages: Math.ceil(mockTransactions.length / pageSize)});
};
service.getTransactionById = function(transactionId) {
var txn = mockTransactions.find(function(t) { return t.transactionId === transactionId; });
return $q.resolve(txn);
};
service.getAllTransactionsForAnalytics = function(startDate, endDate) {
return $q.resolve(mockTransactions);
};
return service;
}]);
})();