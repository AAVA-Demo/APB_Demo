(function() {
'use strict';
angular.module('creditCardApp.dashboard').controller('DashboardController', ['KpiCalculationService', 'CreditCardService', '$scope', '$interval', DashboardController]);
function DashboardController(KpiCalculationService, CreditCardService, $scope, $interval) {
var vm = this;
vm.kpis = {};
vm.cards = [];
vm.loading = true;
vm.error = null;
vm.refreshKPIs = refreshKPIs;
activate();
function activate() {
loadDashboard();
var refreshInterval = $interval(function() {
refreshKPIs();
}, 60000);
$scope.$on('$destroy', function() {
$interval.cancel(refreshInterval);
});
}
function loadDashboard() {
vm.loading = true;
KpiCalculationService.calculateKPIs().then(function(kpis) {
vm.kpis = kpis;
return CreditCardService.getAllCards();
}).then(function(cards) {
vm.cards = cards;
vm.loading = false;
}).catch(function(error) {
vm.error = 'Failed to load dashboard data';
vm.loading = false;
});
}
function refreshKPIs() {
KpiCalculationService.calculateKPIs().then(function(kpis) {
vm.kpis = kpis;
}).catch(function(error) {
console.error('Failed to refresh KPIs', error);
});
}
}
})();