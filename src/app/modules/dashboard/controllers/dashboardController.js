(function() {
'use strict';
angular.module('dashboardModule').controller('DashboardController', ['$scope', '$interval', 'CreditCardService', 'KPIAggregationService', function($scope, $interval, CreditCardService, KPIAggregationService) {
var vm = this;
vm.isLoading = true;
vm.errorMessage = null;
vm.kpiSummary = {};
vm.cards = [];
vm.loadDashboard = function() {
vm.isLoading = true;
vm.errorMessage = null;
CreditCardService.getAllCards().then(function(cards) {
vm.cards = cards;
vm.kpiSummary = KPIAggregationService.calculateKPIs(cards);
vm.isLoading = false;
}).catch(function(error) {
vm.errorMessage = 'Failed to load dashboard data. Please try again.';
vm.isLoading = false;
});
};
vm.refreshDashboard = function() {
vm.loadDashboard();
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
}]);
})();