(function() {
'use strict';
angular.module('creditCardApp')
.controller('DashboardController', ['$scope', '$interval', 'KpiService', 'AuthService', function($scope, $interval, KpiService, AuthService) {
var vm = this;
vm.kpiData = null;
vm.loading = true;
vm.error = null;
function loadKpiData() {
KpiService.fetchKpiData()
.then(function(data) {
vm.kpiData = data;
vm.loading = false;
vm.error = null;
})
.catch(function(error) {
vm.error = 'Failed to load dashboard data. Please try again.';
vm.loading = false;
});
}
if (AuthService.isAuthenticated()) {
loadKpiData();
var refreshInterval = $interval(loadKpiData, 30000);
$scope.$on('$destroy', function() {
$interval.cancel(refreshInterval);
});
} else {
vm.error = 'Please log in to view your dashboard.';
vm.loading = false;
}
}]);
})();