(function() {
'use strict';
angular.module('creditCardDashboard')
.controller('DashboardController', ['$scope', '$interval', 'CreditCardDataService', 'FinancialCalculationService', function($scope, $interval, CreditCardDataService, FinancialCalculationService) {
const vm = this;
vm.kpis = {
monthlySpend: 0,
totalCreditLimit: 0,
totalAvailableCredit: 0,
totalOutstanding: 0
};
vm.loading = true;
vm.error = null;
function fetchDashboardData() {
vm.loading = true;
CreditCardDataService.getAllCards()
.then(function(cards) {
const currentDate = new Date();
const firstDay = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1);
const params = {
month: 'current',
from: firstDay.toISOString().split('T')[0]
};
return CreditCardDataService.getTransactions(params)
.then(function(transactions) {
vm.kpis = FinancialCalculationService.calculateKPIs(cards, transactions);
vm.loading = false;
});
})
.catch(function(error) {
vm.error = 'Failed to load dashboard data';
vm.loading = false;
});
}
fetchDashboardData();
const refreshInterval = $interval(fetchDashboardData, 30000);
$scope.$on('$destroy', function() {
if (refreshInterval) {
$interval.cancel(refreshInterval);
}
});
}]);
})();