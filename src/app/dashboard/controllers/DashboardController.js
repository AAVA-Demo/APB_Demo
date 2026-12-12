angular.module('dashboardModule').controller('DashboardController', ['PortfolioService', '$scope', '$interval', function(PortfolioService, $scope, $interval) {
const vm = this;
vm.kpis = {};
vm.cards = [];
vm.loading = true;
vm.error = null;
function loadDashboard() {
PortfolioService.getPortfolioKPIs().then(function(data) {
vm.kpis = data.kpis;
vm.cards = data.cards;
vm.loading = false;
$scope.$apply();
}).catch(function(error) {
vm.error = 'Failed to load dashboard data';
vm.loading = false;
$scope.$apply();
});
}
loadDashboard();
const refreshInterval = $interval(function() {
loadDashboard();
}, 30000);
$scope.$on('$destroy', function() {
if (refreshInterval) {
$interval.cancel(refreshInterval);
}
});
}]);