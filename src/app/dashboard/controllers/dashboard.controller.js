(function() {
'use strict';
angular.module('creditCardApp.dashboard').controller('DashboardController', ['KPIService', '$scope', '$interval', DashboardController]);
function DashboardController(KPIService, $scope, $interval) {
var vm = this;
vm.kpis = null;
vm.loading = true;
vm.error = null;
vm.autoRefresh = false;
var refreshInterval;
vm.init = function() {
vm.loadKPIs();
};
vm.loadKPIs = function() {
vm.loading = true;
vm.error = null;
KPIService.getDashboardKPIs().then(function(data) {
vm.kpis = data;
vm.loading = false;
}).catch(function(error) {
vm.error = 'Failed to load dashboard data. Please try again.';
vm.loading = false;
});
};
vm.refresh = function() {
KPIService.clearCache();
vm.loadKPIs();
};
vm.toggleAutoRefresh = function() {
vm.autoRefresh = !vm.autoRefresh;
if (vm.autoRefresh) {
refreshInterval = $interval(vm.refresh, 60000);
} else {
if (refreshInterval) {
$interval.cancel(refreshInterval);
}
}
};
$scope.$on('$destroy', function() {
if (refreshInterval) {
$interval.cancel(refreshInterval);
}
});
vm.init();
}
})();