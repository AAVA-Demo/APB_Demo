(function() {
'use strict';
angular.module('creditCardApp.cardManagement').service('TransactionService', TransactionService);
TransactionService.$inject = ['$q', 'MockDataService'];
function TransactionService($q, MockDataService) {
var vm = this;
vm.getCardTransactions = getCardTransactions;
function getCardTransactions(cardId) {
var deferred = $q.defer();
var allTransactions = MockDataService.getTransactions();
var cardTransactions = allTransactions.filter(function(txn) {
return txn.cardId === cardId;
});
deferred.resolve(cardTransactions);
return deferred.promise;
}
}
})();