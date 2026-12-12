(function() {
'use strict';
angular.module('creditCardDashboard')
.controller('DashboardController', ['$scope', 'DashboardService', function($scope, DashboardService) {
var vm = this;
vm.kpis = {};
vm.loading = true;
vm.error = null;
vm.init = function() {
DashboardService.getKPIs().then(function(data) {
vm.kpis = data;
$scope.kpis = data;
vm.loading = false;
}, function(error) {
vm.error = 'Failed to load dashboard data. Please try again.';
vm.loading = false;
});
};
vm.refresh = function() {
vm.loading = true;
vm.error = null;
vm.init();
};
vm.init();
}]);
})();