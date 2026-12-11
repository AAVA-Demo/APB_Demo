(function() {
'use strict';
angular.module('dashboardModule').controller('DashboardController', ['$scope', '$interval', 'AuthService', 'CreditCardDataService', 'KPICalculationService', function($scope, $interval, AuthService, CreditCardDataService, KPICalculationService) {
var vm = this;
vm.kpis = {monthlySpend: 0, totalCreditLimit: 0, availableCredit: 0, outstandingAmount: 0};
vm.cards = [];
vm.loading = true;
vm.error = null;
vm.init = function() {
AuthService.validateSession().then(function(session) {
if (session.sessionValid) {
vm.loadDashboardData();
} else {
vm.error = 'Session validation failed';
vm.loading = false;
}
}, function(err) {
vm.error = 'Authentication error';
vm.loading = false;
});
};
vm.loadDashboardData = function() {
CreditCardDataService.getAllCards().then(function(cards) {
vm.cards = cards;
vm.kpis = KPICalculationService.calculateKPIs(cards);
vm.loading = false;
}, function(err) {
vm.error = 'Failed to load card data';
vm.loading = false;
});
};
vm.refreshData = function() {
vm.loadDashboardData();
};
var autoRefresh = $interval(function() {
vm.loadDashboardData();
}, 30000);
$scope.$on('$destroy', function() {
if (autoRefresh) {
$interval.cancel(autoRefresh);
}
});
vm.init();
}]);
})();