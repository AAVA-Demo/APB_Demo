(function() {
'use strict';
angular.module('creditCardApp.analytics').service('TransactionDataService', TransactionDataService);
TransactionDataService.$inject = ['$q', 'MockDataService', 'AuthService'];
function TransactionDataService($q, MockDataService, AuthService) {
var vm = this;
vm.getTransactions = getTransactions;
function getTransactions(userId, month) {
var deferred = $q.defer();
var transactions = MockDataService.getTransactions();
deferred.resolve(transactions);
return deferred.promise;
}
}
})();