(function() {
  'use strict';
  angular.module('creditCard.analytics')
    .controller('SpendingAnalyticsController', SpendingAnalyticsController);
  SpendingAnalyticsController.$inject = ['$scope', '$rootScope', 'AnalyticsService', 'SpendingDataFactory'];
  function SpendingAnalyticsController($scope, $rootScope, AnalyticsService, SpendingDataFactory) {
    var vm = this;
    vm.chartData = null;
    vm.loading = true;
    vm.error = null;
    vm.dateRange = {
      startDate: new Date(new Date().setFullYear(new Date().getFullYear() - 1)),
      endDate: new Date()
    };
    vm.init = function() {
      vm.loadAnalytics();
    };
    vm.loadAnalytics = function() {
      var userId = $rootScope.currentUser.userId;
      AnalyticsService.getMockSpendingData(userId, vm.dateRange)
        .then(function(data) {
          vm.chartData = SpendingDataFactory.transformForChart(data);
          vm.loading = false;
          vm.error = null;
        })
        .catch(function(error) {
          vm.error = 'Failed to load analytics data. Please try again.';
          vm.loading = false;
        });
    };
    vm.init();
  }
})();