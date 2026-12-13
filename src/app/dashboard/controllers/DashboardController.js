(function() {
'use strict';
angular.module('dashboardModule').controller('DashboardController', ['$scope', '$interval', 'KPIService', 'CreditCardDataService', 'AuthService', function($scope, $interval, KPIService, CreditCardDataService, AuthService) {
var vm = this;
vm.kpiData = {};
vm.cards = [];
vm.isLoading = true;
vm.lastRefreshTime = null;
vm.errorMessage = null;
var refreshInterval;
init();
function init() {
AuthService.validateSession()
.then(function(result) {
var userId = result.userId;
loadKPIData(userId);
setupAutoRefresh(userId);
})
.catch(function(error) {
vm.errorMessage = 'Authentication failed. Please log in.';
vm.isLoading = false;
});
}
function loadKPIData(userId) {
vm.isLoading = true;
KPIService.getKPIData(userId)
.then(function(data) {
vm.kpiData = data;
vm.lastRefreshTime = new Date().toLocaleTimeString();
vm.isLoading = false;
vm.errorMessage = null;
})
.catch(function(error) {
vm.errorMessage = 'Failed to load KPI data. Retrying...';
vm.isLoading = false;
});
}
function setupAutoRefresh(userId) {
refreshInterval = $interval(function() {
loadKPIData(userId);
}, 30000);
}
$scope.$on('$destroy', function() {
if (refreshInterval) {
$interval.cancel(refreshInterval);
}
});
}]);
})();