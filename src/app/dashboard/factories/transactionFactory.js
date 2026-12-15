(function() {
'use strict';
angular.module('dashboardModule').factory('TransactionFactory', ['$http', '$log', '$q', function($http, $log, $q) {
var factory = {};
factory.fetchMonthlyTransactions = function(userId) {
var deferred = $q.defer();
var mockTransactions = [
{transactionId: 'txn1', cardId: 'card1', amount: 150, category: 'Food', transactionDate: '2024-12-01'},
{transactionId: 'txn2', cardId: 'card1', amount: 80, category: 'Fuel', transactionDate: '2024-12-03'},
{transactionId: 'txn3', cardId: 'card2', amount: 200, category: 'Shopping', transactionDate: '2024-12-05'},
{transactionId: 'txn4', cardId: 'card2', amount: 120, category: 'Entertainment', transactionDate: '2024-12-07'},
{transactionId: 'txn5', cardId: 'card3', amount: 300, category: 'Travel', transactionDate: '2024-12-10'}
];
deferred.resolve(mockTransactions);
return deferred.promise;
};
return factory;
}]);
})();