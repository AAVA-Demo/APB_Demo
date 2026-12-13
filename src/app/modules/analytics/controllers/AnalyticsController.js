(function() {
'use strict';
angular.module('creditCardApp')
.controller('AnalyticsController', ['$scope', 'SpendCalculatorService', 'VisualizationService', function($scope, SpendCalculatorService, VisualizationService) {
var vm = this;
vm.categoryChartData = null;
vm.trendChartData = null;
vm.loading = true;
vm.error = null;
vm.dateRange = {
startDate: new Date(new Date().getFullYear(), 0, 1).toISOString().split('T')[0],
endDate: new Date().toISOString().split('T')[0]
};
function loadAnalytics() {
vm.loading = true;
SpendCalculatorService.getCategorySpend(vm.dateRange.startDate, vm.dateRange.endDate)
.then(function(categorySpendArray) {
vm.categoryChartData = VisualizationService.transformToChartData(categorySpendArray);
vm.trendChartData = VisualizationService.transformToTrendChartData(categorySpendArray);
vm.loading = false;
vm.error = null;
})
.catch(function(error) {
vm.error = 'Failed to load analytics data. Please try again.';
vm.loading = false;
});
}
loadAnalytics();
vm.refreshAnalytics = function() {
loadAnalytics();
};
}]);
})();