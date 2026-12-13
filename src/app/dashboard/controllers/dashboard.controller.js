(function() {
'use strict';
angular.module('app.dashboard').controller('DashboardController', ['$scope', '$interval', 'DashboardService', 'CreditCardService', function($scope, $interval, DashboardService, CreditCardService) {
const vm = this;
vm.kpis = {};
vm.cards = [];
vm.loading = true;
vm.error = null;
const loadData = function() {
vm.loading = true;
vm.error = null;
Promise.all([DashboardService.getKPIs(), CreditCardService.getCards()]).then(results => {
vm.kpis = results[0];
vm.cards = results[1];
vm.loading = false;
$scope.$apply();
}).catch(err => {
vm.error = 'Failed to load dashboard data. Please try again.';
vm.loading = false;
$scope.$apply();
});
};
loadData();
const refreshInterval = $interval(() => {
DashboardService.getKPIs().then(data => {
vm.kpis = data;
}).catch(err => {
console.error('Auto-refresh failed:', err);
});
}, 60000);
$scope.$on('$destroy', () => {
$interval.cancel(refreshInterval);
});
}]);
})();