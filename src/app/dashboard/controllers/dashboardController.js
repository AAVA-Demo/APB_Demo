(function() {
'use strict';
angular.module('creditCardApp').controller('DashboardController', ['$scope', '$interval', 'dashboardService', function($scope, $interval, dashboardService) {
const vm = this;
vm.kpis = {};
vm.cards = [];
vm.loading = true;
vm.lastUpdated = null;
vm.loadDashboard = function() {
vm.loading = true;
dashboardService.getDashboardData().then(function(data) {
vm.kpis = data.kpis;
vm.cards = data.cards;
vm.lastUpdated = new Date();
vm.loading = false;
}).catch(function(error) {
console.error('Error loading dashboard:', error);
vm.loading = false;
});
};
vm.refresh = function() {
vm.loadDashboard();
};
vm.loadDashboard();
const refreshInterval = $interval(function() {
vm.loadDashboard();
}, 30000);
$scope.$on('$destroy', function() {
$interval.cancel(refreshInterval);
});
}]);
})();