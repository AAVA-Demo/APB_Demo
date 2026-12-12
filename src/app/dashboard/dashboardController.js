(function() {
    'use strict';
    angular.module('creditCardApp').controller('DashboardController', ['$scope', '$interval', 'KPIService', 'DataRefreshService', function($scope, $interval, KPIService, DataRefreshService) {
        const vm = this;
        vm.dashboardKPIs = null;
        vm.loading = true;
        vm.init = function() {
            KPIService.getDashboardKPIs().then(function(kpis) {
                vm.dashboardKPIs = kpis;
                $scope.dashboardKPIs = kpis;
                vm.loading = false;
            });
            DataRefreshService.startAutoRefresh(function(kpis) {
                vm.dashboardKPIs = kpis;
                $scope.dashboardKPIs = kpis;
            }, 30000);
        };
        vm.init();
        $scope.$on('$destroy', function() {
            DataRefreshService.stopAutoRefresh();
        });
    }]);
})();