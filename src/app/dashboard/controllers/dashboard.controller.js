(function() {
'use strict';
angular.module('dashboardModule')
.controller('DashboardController', ['$scope', '$interval', '$q', 'DashboardService', function($scope, $interval, $q, DashboardService) {
var vm = this;
vm.kpis = {};
vm.creditCards = [];
vm.loading = true;
vm.error = null;
vm.loadDashboard = function() {
vm.loading = true;
vm.error = null;
$q.all([
DashboardService.getKPIs(),
DashboardService.getCreditCards()
]).then(function(results) {
vm.kpis = results[0];
vm.creditCards = results[1];
vm.loading = false;
}).catch(function(error) {
vm.error = 'Failed to load dashboard data. Please try again.';
vm.loading = false;
});
};
vm.loadDashboard();
var refreshInterval = $interval(function() {
vm.loadDashboard();
}, 60000);
$scope.$on('$destroy', function() {
if (refreshInterval) {
$interval.cancel(refreshInterval);
}
});
vm.navigateToCard = function(cardId) {
console.log('Navigating to card details:', cardId);
};
}]);
})();