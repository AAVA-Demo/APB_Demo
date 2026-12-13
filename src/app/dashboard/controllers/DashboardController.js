(function() {
'use strict';
angular.module('creditCardDashboard').controller('DashboardController', ['$scope', '$interval', 'AuthService', 'DataAggregationService', function($scope, $interval, AuthService, DataAggregationService) {
var vm = this;
vm.kpis = {};
vm.loading = true;
vm.error = null;
function init() {
if (!AuthService.validateSession()) {
vm.error = 'Session expired. Please login again.';
vm.loading = false;
return;
}
loadKPIs();
var refreshInterval = $interval(function() {
loadKPIs();
}, 300000);
$scope.$on('$destroy', function() {
$interval.cancel(refreshInterval);
});
}
function loadKPIs() {
var userId = AuthService.getUserId();
DataAggregationService.getAggregatedKPIs(userId).then(function(kpis) {
vm.kpis = kpis;
vm.loading = false;
}, function(error) {
vm.error = 'Failed to load KPIs. Please try again.';
vm.loading = false;
});
}
init();
}]);
})();