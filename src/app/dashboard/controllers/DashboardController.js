(function() {
'use strict';
angular.module('ccDashboardModule').controller('DashboardController', ['$scope', '$interval', 'KpiAggregationService', 'CreditCardDataService', 'DataRefreshFactory', function($scope, $interval, KpiAggregationService, CreditCardDataService, DataRefreshFactory) {
const vm = this;
vm.kpis = {};
vm.cards = [];
vm.loading = true;
vm.refreshInterval = null;
vm.loadDashboardData = function() {
vm.loading = true;
KpiAggregationService.getKpiData().then(function(kpiData) {
vm.kpis = kpiData;
vm.kpiCards = [
{title: 'Monthly Spend', value: kpiData.monthlySpend, icon: 'glyphicon-credit-card', trend: 'up'},
{title: 'Total Credit Limit', value: kpiData.totalCreditLimit, icon: 'glyphicon-stats', trend: 'neutral'},
{title: 'Available Credit', value: kpiData.availableCredit, icon: 'glyphicon-ok-circle', trend: 'up'},
{title: 'Outstanding Amount', value: kpiData.outstandingAmount, icon: 'glyphicon-exclamation-sign', trend: 'down'}
];
return CreditCardDataService.getCards();
}).then(function(cards) {
vm.cards = cards;
vm.loading = false;
}).catch(function(error) {
console.error('Error loading dashboard:', error);
vm.loading = false;
});
};
vm.refreshDashboard = function() {
vm.loadDashboardData();
};
vm.loadDashboardData();
vm.refreshInterval = DataRefreshFactory.startAutoRefresh(vm.loadDashboardData, 300000);
$scope.$on('$destroy', function() {
DataRefreshFactory.stopAutoRefresh(vm.refreshInterval);
});
}]);
})();