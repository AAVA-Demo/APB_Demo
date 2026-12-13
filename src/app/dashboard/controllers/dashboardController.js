(function() {
'use strict';
angular.module('dashboard').controller('DashboardController', DashboardController);
DashboardController.$inject = ['kpiService', 'dataAggregationService', '$scope', '$interval', 'authService'];
function DashboardController(kpiService, dataAggregationService, $scope, $interval, authService) {
var vm = this;
vm.kpis = {};
vm.loading = true;
vm.error = null;
vm.autoRefresh = true;
var refreshInterval;
activate();
function activate() {
authService.validateSession().then(function() {
loadKPIs();
if (vm.autoRefresh) {
refreshInterval = $interval(loadKPIs, 30000);
}
}).catch(function(error) {
vm.error = 'Authentication failed';
vm.loading = false;
});
}
function loadKPIs() {
vm.loading = true;
var userId = 'user123';
dataAggregationService.aggregateCardData(userId).then(function(aggregatedData) {
vm.kpis = kpiService.calculateKPIs(aggregatedData);
vm.loading = false;
}).catch(function(error) {
vm.error = 'Failed to load KPIs';
vm.loading = false;
});
}
$scope.$on('$destroy', function() {
if (refreshInterval) {
$interval.cancel(refreshInterval);
}
});
}
})();