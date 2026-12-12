(function() {
'use strict';
angular.module('transactions').controller('transactionController', ['$scope', '$location', '$routeParams', 'transactionService', 'creditCardService', function($scope, $location, $routeParams, transactionService, creditCardService) {
var vm = this;
vm.transactions = [];
vm.pagination = {
currentPage: 1,
pageSize: 20,
totalCount: 0,
totalPages: 0
};
vm.filters = {
cardId: '',
startDate: '',
endDate: '',
merchant: '',
minAmount: null,
maxAmount: null,
category: ''
};
vm.loading = true;
vm.error = null;
vm.selectedTransaction = null;
vm.cardDetails = null;
vm.cards = [];
function loadTransactions() {
vm.loading = true;
transactionService.getTransactions(vm.pagination.currentPage, vm.pagination.pageSize, vm.filters).then(function(response) {
vm.transactions = response.transactions || [];
vm.pagination.totalCount = response.totalCount || 0;
vm.pagination.totalPages = response.totalPages || 0;
vm.loading = false;
$scope.$apply();
}).catch(function(error) {
vm.error = 'Failed to load transactions. Please try again.';
vm.loading = false;
console.error('Transaction error:', error);
$scope.$apply();
});
}
function loadCards() {
creditCardService.getAllCards().then(function(cards) {
vm.cards = cards;
$scope.$apply();
}).catch(function(error) {
console.error('Error loading cards:', error);
});
}
vm.applyFilters = function() {
vm.pagination.currentPage = 1;
loadTransactions();
};
vm.changePage = function(page) {
vm.pagination.currentPage = page;
loadTransactions();
};
vm.viewTransactionDetail = function(transaction) {
$location.path('/transactions/' + transaction.transactionId);
};
if ($routeParams.transactionId) {
transactionService.getTransactionById($routeParams.transactionId).then(function(transaction) {
vm.selectedTransaction = transaction;
return creditCardService.getCardDetails(transaction.cardId);
}).then(function(card) {
vm.cardDetails = card;
$scope.$apply();
}).catch(function(error) {
vm.error = 'Failed to load transaction details.';
console.error('Transaction detail error:', error);
$scope.$apply();
});
} else {
loadTransactions();
loadCards();
}
vm.backToList = function() {
$location.path('/transactions');
};
}]);
})();