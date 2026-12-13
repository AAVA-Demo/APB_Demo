(function() {
  'use strict';
  angular.module('app.dashboard')
    .controller('DashboardController', ['$scope', 'KPIAggregationService', 'DashboardRefreshFactory', function($scope, KPIAggregationService, DashboardRefreshFactory) {
      const vm = this;
      vm.kpiData = null;
      vm.isLoading = true;
      vm.error = null;
      vm.lastUpdated = null;
      
      vm.kpiMetrics = [];
      
      vm.init = function() {
        vm.loadKPIData();
        DashboardRefreshFactory.startAutoRefresh(function(data) {
          vm.updateKPIData(data);
          $scope.$apply();
        });
      };
      
      vm.loadKPIData = function() {
        vm.isLoading = true;
        vm.error = null;
        KPIAggregationService.getAggregatedKPIs()
          .then(function(data) {
            vm.updateKPIData(data);
            vm.isLoading = false;
          })
          .catch(function(error) {
            vm.error = 'Failed to load dashboard data. Please try again.';
            vm.isLoading = false;
          });
      };
      
      vm.updateKPIData = function(data) {
        vm.kpiData = data;
        vm.lastUpdated = data.lastUpdated || new Date();
        vm.kpiMetrics = [
          {
            label: 'Monthly Spend',
            value: data.monthlySpend,
            icon: 'glyphicon-credit-card',
            trend: 'up',
            trendPercentage: 5.2,
            format: 'currency'
          },
          {
            label: 'Total Credit Limit',
            value: data.totalCreditLimit,
            icon: 'glyphicon-stats',
            trend: 'neutral',
            trendPercentage: 0,
            format: 'currency'
          },
          {
            label: 'Available Credit',
            value: data.availableCredit,
            icon: 'glyphicon-ok-circle',
            trend: 'down',
            trendPercentage: 3.1,
            format: 'currency'
          },
          {
            label: 'Outstanding Amount',
            value: data.outstandingAmount,
            icon: 'glyphicon-exclamation-sign',
            trend: 'up',
            trendPercentage: 2.8,
            format: 'currency'
          }
        ];
      };
      
      vm.refresh = function() {
        vm.loadKPIData();
      };
      
      $scope.$on('$destroy', function() {
        DashboardRefreshFactory.stopAutoRefresh();
      });
      
      vm.init();
    }]);
})();