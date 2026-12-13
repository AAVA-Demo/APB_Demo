(function() {
'use strict';
angular.module('transactionManagement')
.controller('TransactionController', ['$scope', '$location', 'TransactionService', 'CreditCardService', 'AnalyticsFactory', 'DateUtilService', function($scope, $location, TransactionService, CreditCardService, AnalyticsFactory, DateUtilService) {
var vm = this;
vm.transactions = [];
vm.creditCards = [];
vm.cardSpendData = [];
vm.monthlyTrendData = [];
vm.loading = true;
vm.error = null;
vm.paginationConfig = {
currentPage: 1,
pageSize: 20,
totalRecords: 0
};
vm.filterCriteria = {
cardId: null,
startDate: null,
endDate: null
};
vm.selectedCard = null;
vm.init = function() {
vm.loading = true;
CreditCardService.getAllCards().then(function(cards) {
vm.creditCards = cards;
return vm.loadTransactions();
}).then(function() {
vm.loading = false;
}).catch(function(error) {
vm.error = 'Failed to load data. Please try again.';
vm.loading = false;
});
};
vm.loadTransactions = function() {
return TransactionService.getTransactions(vm.paginationConfig, vm.filterCriteria)
.then(function(data) {
vm.transactions = data.transactions || [];
vm.paginationConfig.totalRecords = data.totalRecords || 0;
vm.updateAnalytics();
})
.catch(function(error) {
vm.error = 'Failed to load transactions.';
});
};
vm.updateAnalytics = function() {
vm.cardSpendData = AnalyticsFactory.getCardWiseSpend(vm.transactions);
vm.monthlyTrendData = AnalyticsFactory.getMonthlyTrend(vm.transactions);
};
vm.onCardFilterChange = function() {
vm.paginationConfig.currentPage = 1;
vm.loadTransactions();
};
vm.onPageChange = function() {
vm.loadTransactions();
};
vm.selectCard = function(cardId) {
vm.selectedCard = cardId;
vm.filterCriteria.cardId = cardId;
vm.onCardFilterChange();
};
vm.clearFilters = function() {
vm.filterCriteria = {
cardId: null,
startDate: null,
endDate: null
};
vm.selectedCard = null;
vm.onCardFilterChange();
};
vm.init();
}]);
})();