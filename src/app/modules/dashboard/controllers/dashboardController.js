(function() {
'use strict';
angular.module('creditCardApp').controller('dashboardController', ['$scope', '$interval', 'kpiService', function($scope, $interval, kpiService) {
const vm = this;
vm.kpis = null;
vm.loading = true;
vm.error = null;
let refreshInterval;
function loadKPIs() {
kpiService.getKPIs().then(function(data) {
vm.kpis = data;
vm.loading = false;
$scope.$apply();
}).catch(function(err) {
vm.error = 'Failed to load KPI data. Please try again.';
vm.loading = false;
$scope.$apply();
});
}
loadKPIs();
refreshInterval = $interval(function() {
kpiService.getKPIs().then(function(data) {
vm.kpis = data;
});
}, 60000);
$scope.$on('$destroy', function() {
if (refreshInterval) {
$interval.cancel(refreshInterval);
}
});
}]);
})();