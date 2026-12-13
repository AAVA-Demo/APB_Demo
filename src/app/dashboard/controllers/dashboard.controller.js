(function() {
'use strict';
angular.module('creditCard.dashboard').controller('DashboardController', ['$scope', '$interval', 'KPIService', function($scope, $interval, KPIService) {
const vm = this;
vm.kpis = {};
vm.loading = true;
vm.error = null;
activate();
function activate() {
loadKPIs();
const refreshInterval = $interval(loadKPIs, 60000);
$scope.$on('$destroy', () => {
$interval.cancel(refreshInterval);
});
}
function loadKPIs() {
KPIService.getKPIs().then(data => {
vm.kpis = data;
vm.loading = false;
}).catch(err => {
vm.error = 'Failed to load KPI data';
vm.loading = false;
});
}
}]);
})();