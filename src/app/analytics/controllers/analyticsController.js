(function() {
'use strict';
angular.module('analyticsModule').controller('AnalyticsController', ['$scope', 'AnalyticsService', 'AuthService', function($scope, AnalyticsService, AuthService) {
var vm = this;
vm.transactions = [];
vm.categoryData = [];
vm.trendData = [];
vm.loading = true;
vm.error = null;
vm.chartLabels = [];
vm.chartData = [];
vm.trendLabels = [];
vm.trendChartData = [];
function loadAnalytics() {
vm.loading = true;
AuthService.validateSession().then(function(userId) {
AnalyticsService.getTransactionAnalytics(userId).then(function(data) {
vm.transactions = data.transactions;
vm.categoryData = data.categoryData;
vm.trendData = data.trendData;
vm.chartLabels = vm.categoryData.map(function(c) { return c.category; });
vm.chartData = vm.categoryData.map(function(c) { return c.totalAmount; });
vm.trendLabels = vm.trendData.map(function(t) { return t.month; });
vm.trendChartData = vm.trendData.map(function(t) { return t.totalSpend; });
vm.loading = false;
$scope.$apply();
}, function(error) {
vm.error = 'Failed to load analytics data';
vm.loading = false;
$scope.$apply();
});
});
}
loadAnalytics();
}]);
})();