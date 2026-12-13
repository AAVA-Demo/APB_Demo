(function() {
'use strict';
angular.module('creditCardApp.dashboard').controller('DashboardController', ['$scope', '$interval', 'KPIAggregationService', function($scope, $interval, KPIAggregationService) {
const vm = this;
vm.kpis = {};
vm.loading = true;
vm.error = null;
vm.lastUpdated = null;
const loadKPIs = function() {
KPIAggregationService.getKPIs().then(function(data) {
vm.kpis = data;
vm.lastUpdated = new Date();
vm.loading = false;
vm.error = null;
$scope.$apply();
}).catch(function(err) {
vm.error = 'Failed to load KPI data. Please try again.';
vm.loading = false;
$scope.$apply();
});
};
loadKPIs();
const refreshInterval = $interval(function() {
KPIAggregationService.getKPIs().then(function(data) {
vm.kpis = data;
vm.lastUpdated = new Date();
}).catch(function(err) {
console.error('Auto-refresh failed:', err);
});
}, 30000);
$scope.$on('$destroy', function() {
if (refreshInterval) {
$interval.cancel(refreshInterval);
}
});
}]);
})();