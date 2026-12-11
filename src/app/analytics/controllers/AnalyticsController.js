(function() {
'use strict';
angular.module('spendingAnalyticsModule').controller('AnalyticsController', ['$scope', '$filter', 'TransactionDataService', 'DataAggregationFactory', function($scope, $filter, TransactionDataService, DataAggregationFactory) {
const vm = this;
vm.loading = true;
vm.error = null;
vm.chartData = {};
vm.selectedCard = null;
vm.dateRange = {start: null, end: null};
const loadAnalytics = function() {
TransactionDataService.getTransactions(vm.dateRange, vm.selectedCard).then(function(transactions) {
vm.chartData.categoryWise = DataAggregationFactory.aggregateByCategory(transactions);
vm.chartData.cardWise = DataAggregationFactory.aggregateByCard(transactions);
vm.chartData.monthly = DataAggregationFactory.aggregateByMonth(transactions);
vm.loading = false;
$scope.$apply();
}).catch(function(error) {
vm.error = 'Failed to load analytics data';
vm.loading = false;
$scope.$apply();
});
};
loadAnalytics();
vm.applyFilters = function() {
vm.loading = true;
loadAnalytics();
};
}]);
})();