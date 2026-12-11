(function() {
'use strict';
angular.module('creditCardApp').service('transactionService', ['$q', 'apiService', function($q, apiService) {
const mockTransactions = [
{id: 'T001', cardId: 'C001', date: new Date('2024-01-15'), merchant: 'Whole Foods', description: 'Grocery shopping', amount: 125.50, status: 'Posted'},
{id: 'T002', cardId: 'C001', date: new Date('2024-01-16'), merchant: 'Shell Gas Station', description: 'Fuel', amount: 45.00, status: 'Posted'},
{id: 'T003', cardId: 'C002', date: new Date('2024-01-17'), merchant: 'Amazon', description: 'Online shopping', amount: 230.75, status: 'Posted'},
{id: 'T004', cardId: 'C002', date: new Date('2024-01-18'), merchant: 'Delta Airlines', description: 'Flight booking', amount: 450.00, status: 'Posted'},
{id: 'T005', cardId: 'C003', date: new Date('2024-01-19'), merchant: 'Netflix', description: 'Subscription', amount: 15.99, status: 'Posted'},
{id: 'T006', cardId: 'C001', date: new Date('2024-01-20'), merchant: 'Starbucks', description: 'Coffee', amount: 6.50, status: 'Posted'},
{id: 'T007', cardId: 'C003', date: new Date('2024-01-21'), merchant: 'CVS Pharmacy', description: 'Medication', amount: 32.00, status: 'Posted'},
{id: 'T008', cardId: 'C002', date: new Date('2024-01-22'), merchant: 'Target', description: 'Household items', amount: 85.25, status: 'Posted'},
{id: 'T009', cardId: 'C001', date: new Date('2024-01-23'), merchant: 'Electric Company', description: 'Utility bill', amount: 120.00, status: 'Posted'},
{id: 'T010', cardId: 'C003', date: new Date('2024-01-24'), merchant: 'Coursera', description: 'Online course', amount: 49.00, status: 'Posted'}
];
let cachedTransactions = null;
this.getTransactions = function() {
if (cachedTransactions) {
return $q.resolve(cachedTransactions);
}
return apiService.get('/transactions').then(function(data) {
cachedTransactions = data;
return data;
}).catch(function() {
cachedTransactions = mockTransactions;
return $q.resolve(mockTransactions);
});
};
}]);
})();