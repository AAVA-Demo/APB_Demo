angular.module('creditCardApp').factory('transactionDataFactory', ['$http', '$q', 'authFactory', function($http, $q, authFactory) {
const factory = {};
const cache = {};
factory.getTransactions = function(filters) {
const deferred = $q.defer();
const cacheKey = JSON.stringify(filters || {});
if (cache[cacheKey]) {
deferred.resolve(cache[cacheKey]);
return deferred.promise;
}
$http.get('/api/transactions', {headers: authFactory.getAuthHeaders(), params: filters}).then(function(response) {
const mockData = [
{transactionId: 'T001', cardId: 'C001', amount: 1200, category: 'Food & Dining', merchantName: 'Restaurant ABC', transactionDate: new Date('2024-01-15'), description: 'Dinner'},
{transactionId: 'T002', cardId: 'C001', amount: 3500, category: 'Shopping', merchantName: 'Store XYZ', transactionDate: new Date('2024-01-18'), description: 'Electronics'},
{transactionId: 'T003', cardId: 'C002', amount: 800, category: 'Fuel', merchantName: 'Gas Station', transactionDate: new Date('2024-01-20'), description: 'Fuel'},
{transactionId: 'T004', cardId: 'C001', amount: 2000, category: 'Travel', merchantName: 'Airline', transactionDate: new Date('2024-01-22'), description: 'Flight'},
{transactionId: 'T005', cardId: 'C003', amount: 5000, category: 'Shopping', merchantName: 'Mall', transactionDate: new Date('2024-01-25'), description: 'Clothing'},
{transactionId: 'T006', cardId: 'C002', amount: 600, category: 'Entertainment', merchantName: 'Cinema', transactionDate: new Date('2024-02-01'), description: 'Movies'},
{transactionId: 'T007', cardId: 'C003', amount: 1500, category: 'Utilities', merchantName: 'Electric Co', transactionDate: new Date('2024-02-05'), description: 'Bill'},
{transactionId: 'T008', cardId: 'C001', amount: 900, category: 'Healthcare', merchantName: 'Pharmacy', transactionDate: new Date('2024-02-10'), description: 'Medicine'},
{transactionId: 'T009', cardId: 'C002', amount: 1200, category: 'Education', merchantName: 'Bookstore', transactionDate: new Date('2024-02-12'), description: 'Books'},
{transactionId: 'T010', cardId: 'C003', amount: 400, category: 'Miscellaneous', merchantName: 'General Store', transactionDate: new Date('2024-02-15'), description: 'Misc'}
];
cache[cacheKey] = mockData;
deferred.resolve(mockData);
}, function(error) {
deferred.reject(error);
});
return deferred.promise;
};
return factory;
}]);