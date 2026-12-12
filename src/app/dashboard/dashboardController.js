angular.module('creditCardApp').controller('DashboardController', ['$scope', '$interval', 'kpiAggregationService', 'authService', function($scope, $interval, kpiAggregationService, authService) {
var vm = this;
vm.kpiData = null;
vm.loading = true;
vm.error = null;
vm.loadKPIData = function() {
if (!authService.isAuthenticated()) {
vm.error = 'Authentication required';
vm.loading = false;
return;
}
kpiAggregationService.getKPIData().then(function(data) {
vm.kpiData = data;
vm.loading = false;
}, function(error) {
vm.error = 'Failed to load KPI data';
vm.loading = false;
});
};
vm.loadKPIData();
var refreshInterval = $interval(function() {
vm.loadKPIData();
}, 30000);
$scope.$on('$destroy', function() {
if (refreshInterval) {
$interval.cancel(refreshInterval);
}
});
}]);