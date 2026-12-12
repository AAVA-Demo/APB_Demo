(function() {
    'use strict';
    angular.module('creditCardApp').controller('AnalyticsController', ['$scope', 'AnalyticsService', 'DashboardIntegrationService', function($scope, AnalyticsService, DashboardIntegrationService) {
        const vm = this;
        vm.spendingAnalytics = null;
        vm.loading = true;
        vm.selectedView = 'category';
        vm.init = function() {
            AnalyticsService.getSpendingAnalytics().then(function(analytics) {
                vm.spendingAnalytics = analytics;
                $scope.spendingAnalytics = analytics;
                vm.loading = false;
                DashboardIntegrationService.syncMonthlySpendMetrics();
            }, function(error) {
                vm.loading = false;
                console.error('Failed to load analytics', error);
            });
        };
        vm.switchView = function(view) {
            vm.selectedView = view;
        };
        vm.init();
    }]);
})();