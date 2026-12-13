(function() {
'use strict';
angular.module('creditCardApp.dashboard').controller('DashboardController', ['$scope', '$interval', 'kpiAggregationService', function($scope, $interval, kpiAggregationService) {
var vm = this;
vm.kpiData = {};
vm.loading = true;
vm.error = null;
vm.loadKPIs = function() {
vm.loading = true;
vm.error = null;
kpiAggregationService.getKPISummary().then(function(data) {
vm.kpiData = data;
vm.loading = false;
}, function(error) {
vm.error = 'Failed to load KPI data. Please try again.';
vm.loading = false;
});
};
vm.refresh = function() {
vm.loadKPIs();
};
vm.loadKPIs();
var refreshInterval = $interval(function() {
vm.loadKPIs();
}, 300000);
$scope.$on('$destroy', function() {
if(refreshInterval) {
$interval.cancel(refreshInterval);
}
});
}]);
})();