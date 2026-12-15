(function() {
'use strict';
angular.module('dashboardModule').controller('DashboardController', ['$scope', 'DashboardService', 'AuthService', '$interval', function($scope, DashboardService, AuthService, $interval) {
var vm = this;
vm.kpis = {};
vm.loading = true;
vm.error = null;
var refreshInterval;
function loadDashboard() {
vm.loading = true;
AuthService.validateSession().then(function(userId) {
DashboardService.getDashboardKPIs(userId).then(function(data) {
vm.kpis = data;
vm.loading = false;
$scope.$apply();
}, function(error) {
vm.error = 'Failed to load dashboard data';
vm.loading = false;
$scope.$apply();
});
});
}
loadDashboard();
refreshInterval = $interval(function() {
loadDashboard();
}, 45000);
$scope.$on('$destroy', function() {
if (refreshInterval) {
$interval.cancel(refreshInterval);
}
});
}]);
})();