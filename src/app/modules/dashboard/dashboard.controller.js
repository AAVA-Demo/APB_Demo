(function() {
'use strict';
angular.module('app.dashboard').controller('DashboardController', ['$scope', '$q', '$interval', 'CreditCardService', 'TransactionService', function($scope, $q, $interval, CreditCardService, TransactionService) {
var vm = this;
vm.kpiData = {monthlySpend: 0, totalCreditLimit: 0, availableCredit: 0, outstandingAmount: 0};
vm.loading = true;
vm.error = null;
function loadDashboardData() {
vm.loading = true;
$q.all([CreditCardService.getAllCards(), TransactionService.getMonthlySpend()])
.then(function(results) {
var cards = results[0] || [];
var transactions = results[1] || [];
vm.kpiData.totalCreditLimit = cards.reduce(function(sum, card) {return sum + (card.creditLimit || 0);}, 0);
vm.kpiData.availableCredit = cards.reduce(function(sum, card) {return sum + (card.availableCredit || 0);}, 0);
vm.kpiData.outstandingAmount = cards.reduce(function(sum, card) {return sum + (card.currentBalance || 0);}, 0);
vm.kpiData.monthlySpend = transactions.reduce(function(sum, t) {return sum + (t.monthlySpend || 0);}, 0);
vm.loading = false;
}, function(error) {
vm.error = 'Failed to load dashboard data';
vm.loading = false;
});
}
loadDashboardData();
var refreshInterval = $interval(loadDashboardData, 30000);
$scope.$on('$destroy', function() {$interval.cancel(refreshInterval);});
}]);
})();