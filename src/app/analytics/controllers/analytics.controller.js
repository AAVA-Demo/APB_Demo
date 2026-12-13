(function() {
'use strict';
angular.module('creditCard.analytics').controller('AnalyticsController', ['$scope', 'TransactionService', 'TransactionAggregationService', function($scope, TransactionService, TransactionAggregationService) {
const vm = this;
vm.categoryData = [];
vm.trendData = [];
vm.loading = true;
vm.error = null;
activate();
function activate() {
const endDate = new Date();
const startDate = new Date();
startDate.setMonth(startDate.getMonth() - 6);
const startDateStr = startDate.toISOString().split('T')[0];
const endDateStr = endDate.toISOString().split('T')[0];
TransactionService.getTransactions(startDateStr, endDateStr).then(transactions => {
vm.categoryData = TransactionAggregationService.aggregateByCategory(transactions);
vm.trendData = TransactionAggregationService.aggregateByMonth(transactions);
vm.loading = false;
}).catch(err => {
vm.error = 'Failed to load transaction data';
vm.loading = false;
});
}
}]);
})();