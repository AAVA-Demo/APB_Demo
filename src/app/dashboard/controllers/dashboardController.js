(function() {
'use strict';
angular.module('dashboard').controller('dashboardController', ['$scope', '$interval', 'aggregationService', 'authService', function($scope, $interval, aggregationService, authService) {
var vm = this;
vm.kpis = {};
vm.cards = [];
vm.loading = true;
vm.error = null;
var refreshInterval;
function loadDashboardData() {
var userId = authService.getUserId();
aggregationService.getDashboardData(userId).then(function(data) {
vm.kpis = data.kpis;
vm.cards = data.cards;
vm.loading = false;
$scope.$apply();
}).catch(function(error) {
vm.error = 'Failed to load dashboard data. Please try again.';
vm.loading = false;
console.error('Dashboard error:', error);
$scope.$apply();
});
}
loadDashboardData();
refreshInterval = $interval(function() {
loadDashboardData();
}, 60000);
$scope.$on('$destroy', function() {
if (refreshInterval) {
$interval.cancel(refreshInterval);
}
});
}]);
})();