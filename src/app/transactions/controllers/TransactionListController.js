angular.module('transactionModule').controller('TransactionListController', ['TransactionService', 'CardService', '$scope', function(TransactionService, CardService, $scope) {
const vm = this;
vm.transactions = [];
vm.cards = [];
vm.cardWiseSpend = [];
vm.paginationState = {
currentPage: 1,
pageSize: 20,
totalRecords: 0
};
vm.filterCriteria = {
merchant: '',
cardId: null,
startDate: null,
endDate: null
};
vm.loading = true;
vm.error = null;
vm.viewMode = 'list';
function loadTransactions() {
vm.loading = true;
TransactionService.getTransactions(vm.filterCriteria.cardId, vm.paginationState.currentPage, vm.paginationState.pageSize, vm.filterCriteria).then(function(data) {
vm.transactions = data.transactions;
vm.paginationState.totalRecords = data.totalRecords;
vm.loading = false;
$scope.$apply();
}).catch(function(error) {
vm.error = 'Failed to load transactions';
vm.loading = false;
$scope.$apply();
});
}
function loadCardWiseSpend() {
TransactionService.getCardWiseSpend().then(function(data) {
vm.cardWiseSpend = data;
$scope.$apply();
}).catch(function(error) {
console.error('Failed to load card-wise spend:', error);
});
}
CardService.getAllCards().then(function(cards) {
vm.cards = cards;
$scope.$apply();
});
vm.applyFilter = function() {
vm.paginationState.currentPage = 1;
loadTransactions();
};
vm.pageChanged = function() {
loadTransactions();
};
vm.switchView = function(mode) {
vm.viewMode = mode;
if (mode === 'cardwise') {
loadCardWiseSpend();
}
};
loadTransactions();
}]);