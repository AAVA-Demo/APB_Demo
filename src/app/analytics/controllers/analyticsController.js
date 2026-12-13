(function() {
'use strict';
angular.module('analytics').controller('AnalyticsController', AnalyticsController);
AnalyticsController.$inject = ['analyticsService', 'transactionDataService', '$scope'];
function AnalyticsController(analyticsService, transactionDataService, $scope) {
var vm = this;
vm.analyticsData = null;
vm.loading = true;
vm.error = null;
vm.filter = {category: null, startDate: null, endDate: null};
vm.applyFilter = applyFilter;
activate();
function activate() {
analyticsService.getSpendingAnalytics().then(function(data) {
vm.analyticsData = data;
vm.loading = false;
$scope.$apply();
}).catch(function(error) {
vm.error = 'Failed to load analytics';
vm.loading = false;
$scope.$apply();
});
}
function applyFilter() {
vm.loading = true;
analyticsService.getFilteredAnalytics(vm.filter).then(function(data) {
vm.analyticsData = data;
vm.loading = false;
$scope.$apply();
}).catch(function(error) {
vm.error = 'Failed to apply filter';
vm.loading = false;
$scope.$apply();
});
}
}
})();