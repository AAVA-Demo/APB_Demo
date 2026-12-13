(function() {
'use strict';
angular.module('creditCardApp.dashboard').controller('DashboardController', DashboardController);
DashboardController.$inject = ['$scope', 'DashboardApiService', 'KpiCalculatorFactory', 'AuthService'];
function DashboardController($scope, DashboardApiService, KpiCalculatorFactory, AuthService) {
var vm = this;
vm.kpis = {};
vm.loading = true;
vm.error = null;
vm.$onInit = init;
init();
function init() {
vm.loading = true;
var userId = AuthService.getUserId();
DashboardApiService.getPortfolioData(userId).then(function(portfolio) {
vm.kpis = KpiCalculatorFactory.calculateAggregatedKpis(portfolio.cards);
vm.loading = false;
$scope.$apply();
}).catch(function(error) {
vm.error = 'Failed to load dashboard data';
vm.loading = false;
$scope.$apply();
});
}
}
})();