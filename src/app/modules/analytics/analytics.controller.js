(function() {
'use strict';
angular.module('spendingAnalytics')
.controller('AnalyticsController', ['$scope', 'TransactionDataService', 'CategoryService', 'AnalyticsEngineService', function($scope, TransactionDataService, CategoryService, AnalyticsEngineService) {
const vm = this;
vm.categorySpending = [];
vm.monthlyTrends = [];
vm.loading = true;
vm.error = null;
vm.selectedCategory = null;
function init() {
vm.loading = true;
const endDate = new Date();
const startDate = new Date();
startDate.setMonth(startDate.getMonth() - 12);
const dateRange = {
from: startDate.toISOString().split('T')[0],
to: endDate.toISOString().split('T')[0]
};
TransactionDataService.getTransactions(dateRange)
.then(function(transactions) {
const classified = CategoryService.classifyTransactions(transactions);
vm.categorySpending = AnalyticsEngineService.aggregateByCategory(classified);
vm.monthlyTrends = AnalyticsEngineService.computeMonthlyTrends(classified);
vm.loading = false;
vm.renderCharts();
})
.catch(function(error) {
vm.error = 'Failed to load analytics data';
vm.loading = false;
});
}
vm.renderCharts = function() {
$scope.$broadcast('renderCategoryChart', vm.categorySpending);
$scope.$broadcast('renderTrendChart', vm.monthlyTrends);
};
vm.selectCategory = function(category) {
vm.selectedCategory = category;
};
init();
}]);
})();