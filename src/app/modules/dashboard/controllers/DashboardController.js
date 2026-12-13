(function() {
'use strict';
angular.module('dashboardModule')
.controller('DashboardController', ['$scope', 'DashboardAggregationService', function($scope, DashboardAggregationService) {
var vm = this;
vm.kpiData = null;
vm.loading = true;
vm.error = null;
vm.refreshData = function() {
vm.loading = true;
vm.error = null;
DashboardAggregationService.getKPIs().then(function(data) {
vm.kpiData = data;
vm.loading = false;
}, function(error) {
vm.error = 'Failed to load dashboard data. Please try again.';
vm.loading = false;
});
};
vm.refreshData();
}]);
})();