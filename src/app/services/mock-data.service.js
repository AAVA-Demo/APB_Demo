(function() {
'use strict';
angular.module('creditCardApp').service('MockDataService', MockDataService);
MockDataService.$inject = [];
function MockDataService() {
var vm = this;
vm.getCards = getCards;
vm.getTransactions = getTransactions;
function getCards() {
return [
{cardId: 'card-001', cardNumber: '**** **** **** 1234', cardType: 'Visa Platinum', bankName: 'Chase Bank', creditLimit: 10000, currentBalance: 3500, availableCredit: 6500, utilizationPercentage: 35, monthlySpend: 2800, dueDate: new Date('2024-02-15')},
{cardId: 'card-002', cardNumber: '**** **** **** 5678', cardType: 'Mastercard Gold', bankName: 'Citibank', creditLimit: 8000, currentBalance: 2000, availableCredit: 6000, utilizationPercentage: 25, monthlySpend: 1500, dueDate: new Date('2024-02-20')},
{cardId: 'card-003', cardNumber: '**** **** **** 9012', cardType: 'Amex Blue', bankName: 'American Express', creditLimit: 15000, currentBalance: 5000, availableCredit: 10000, utilizationPercentage: 33, monthlySpend: 3200, dueDate: new Date('2024-02-18')}
];
}
function getTransactions() {
return [
{transactionId: 'txn-001', cardId: 'card-001', amount: 85.50, date: new Date('2024-01-05'), merchant: 'Olive Garden', category: 'Food & Dining', description: 'Dinner'},
{transactionId: 'txn-002', cardId: 'card-001', amount: 45.00, date: new Date('2024-01-07'), merchant: 'Shell Gas', category: 'Fuel', description: 'Gas refill'},
{transactionId: 'txn-003', cardId: 'card-001', amount: 250.00, date: new Date('2024-01-10'), merchant: 'Amazon', category: 'Shopping', description: 'Electronics'},
{transactionId: 'txn-004', cardId: 'card-002', amount: 120.00, date: new Date('2024-01-08'), merchant: 'Delta Airlines', category: 'Travel', description: 'Flight booking'},
{transactionId: 'txn-005', cardId: 'card-002', amount: 60.00, date: new Date('2024-01-12'), merchant: 'AMC Theaters', category: 'Entertainment', description: 'Movie tickets'},
{transactionId: 'txn-006', cardId: 'card-003', amount: 150.00, date: new Date('2024-01-15'), merchant: 'Electric Company', category: 'Utilities', description: 'Monthly bill'},
{transactionId: 'txn-007', cardId: 'card-003', amount: 200.00, date: new Date('2024-01-18'), merchant: 'City Hospital', category: 'Healthcare', description: 'Consultation'},
{transactionId: 'txn-008', cardId: 'card-001', amount: 500.00, date: new Date('2024-01-20'), merchant: 'University', category: 'Education', description: 'Course fee'},
{transactionId: 'txn-009', cardId: 'card-002', amount: 75.00, date: new Date('2024-01-22'), merchant: 'Starbucks', category: 'Food & Dining', description: 'Coffee'},
{transactionId: 'txn-010', cardId: 'card-003', amount: 90.00, date: new Date('2024-01-25'), merchant: 'Target', category: 'Shopping', description: 'Groceries'},
{transactionId: 'txn-011', cardId: 'card-001', amount: 40.00, date: new Date('2024-01-28'), merchant: 'BP Gas', category: 'Fuel', description: 'Gas refill'},
{transactionId: 'txn-012', cardId: 'card-002', amount: 30.00, date: new Date('2024-01-30'), merchant: 'Misc Store', category: 'Miscellaneous', description: 'General purchase'}
];
}
}
})();