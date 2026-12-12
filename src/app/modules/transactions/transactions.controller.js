(function() {
'use strict';
angular.module('transactionManagement').controller('TransactionController', ['$scope', 'TransactionService', 'CreditCardService', function($scope, TransactionService, CreditCardService) {
var vm = this;
vm.transactions = [];
vm.cards = [];
vm.selectedCard = null;
vm.selectedTransaction = null;
vm.loading = true;
vm.error = null;
vm.currentPage = 1;
vm.pageSize = 20;
vm.hasMore = false;
vm.filterByCard = function(cardId) {
vm.selectedCard = cardId;
vm.transactions = [];
vm.currentPage = 1;
loadTransactions();
};
vm.loadMore = function() {
if (vm.hasMore && !vm.loading) {
vm.currentPage++;
loadTransactions(true);
}
};
vm.viewDetails = function(transaction) {
vm.selectedTransaction = transaction;
};
vm.closeDetails = function() {
vm.selectedTransaction = null;
};
function loadTransactions(append) {
vm.loading = true;
vm.error = null;
TransactionService.getTransactions(vm.selectedCard, vm.currentPage, vm.pageSize).then(function(response) {
if (append) {
vm.transactions = vm.transactions.concat(response.transactions);
} else {
vm.transactions = response.transactions;
}
vm.hasMore = response.hasMore;
vm.loading = false;
$scope.$apply();
}, function(error) {
vm.error = 'Failed to load transactions. Please try again.';
vm.loading = false;
$scope.$apply();
});
}
function init() {
CreditCardService.getAllCards().then(function(cards) {
vm.cards = cards;
$scope.$apply();
});
loadTransactions();
}
init();
}]);
})();