(function() {
'use strict';
angular.module('dashboardModule').controller('DashboardController', ['$scope', '$interval', 'AuthService', 'CreditCardDataService', 'KPICalculatorFactory', function($scope, $interval, AuthService, CreditCardDataService, KPICalculatorFactory) {
const vm = this;
vm.kpis = {};
vm.loading = true;
vm.error = null;
const loadDashboard = function() {
AuthService.verifyAuth().then(function(token) {
return CreditCardDataService.getAllCards();
}).then(function(cards) {
vm.kpis = KPICalculatorFactory.calculateKPIs(cards);
vm.loading = false;
$scope.$apply();
}).catch(function(error) {
vm.error = 'Failed to load dashboard data';
vm.loading = false;
$scope.$apply();
});
};
loadDashboard();
const refreshInterval = $interval(loadDashboard, 30000);
$scope.$on('$destroy', function() {
$interval.cancel(refreshInterval);
});
}]);
})();