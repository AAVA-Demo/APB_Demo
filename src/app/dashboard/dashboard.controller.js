(function() {
'use strict';
angular.module('creditCard.dashboard')
.controller('DashboardController', ['$scope', 'KpiAggregationService', function($scope, KpiAggregationService) {
var vm = this;
vm.kpiSummary = null;
vm.loading = true;
vm.error = null;
vm.loadKpis = function() {
vm.loading = true;
vm.error = null;
KpiAggregationService.getKpiSummary()
.then(function(data) {
vm.kpiSummary = data;
vm.loading = false;
})
.catch(function(error) {
vm.error = 'Failed to load dashboard KPIs. Please try again.';
vm.loading = false;
});
};
vm.loadKpis();
}]);
})();