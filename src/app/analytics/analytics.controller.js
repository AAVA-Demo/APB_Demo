(function() {
  'use strict';
  angular.module('creditCard.analytics')
    .controller('AnalyticsController', ['$scope', 'AnalyticsService', function($scope, AnalyticsService) {
      var vm = this;
      vm.trendData = null;
      vm.categoryData = null;
      vm.cardData = null;
      vm.loading = true;
      vm.error = null;
      var now = new Date();
      var twelveMonthsAgo = new Date();
      twelveMonthsAgo.setMonth(now.getMonth() - 12);
      var dateRange = {
        startDate: twelveMonthsAgo.toISOString().split('T')[0],
        endDate: now.toISOString().split('T')[0]
      };
      AnalyticsService.loadAnalytics(dateRange).then(function(data) {
        vm.trendData = data.trendData;
        vm.categoryData = data.categoryData;
        vm.cardData = data.cardData;
        vm.loading = false;
      }).catch(function(err) {
        vm.error = 'Failed to load analytics data';
        vm.loading = false;
      });
    }]);
})();