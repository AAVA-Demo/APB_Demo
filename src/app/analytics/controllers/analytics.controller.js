(function() {
  'use strict';
  angular.module('creditCardApp.analytics')
    .controller('AnalyticsController', ['$scope', 'AnalyticsEngine', 'AuthService', function($scope, AnalyticsEngine, AuthService) {
      var vm = this;
      vm.analytics = null;
      vm.loading = true;
      vm.error = null;
      vm.timeRange = { months: 12 };
      
      vm.loadAnalytics = function() {
        vm.loading = true;
        vm.error = null;
        var userId = AuthService.getUserId();
        
        var endDate = new Date();
        var startDate = new Date();
        startDate.setMonth(startDate.getMonth() - vm.timeRange.months);
        
        var timeRange = {
          startDate: startDate.toISOString(),
          endDate: endDate.toISOString()
        };
        
        AnalyticsEngine.getAnalyticsSummary(userId, timeRange).then(function(analytics) {
          vm.analytics = analytics;
          vm.loading = false;
          vm.renderCharts();
        }).catch(function(error) {
          vm.error = 'Failed to load analytics data. Please try again.';
          vm.loading = false;
          console.error('Analytics load error:', error);
        });
      };
      
      vm.updateAnalytics = function(months) {
        vm.timeRange.months = months;
        vm.loadAnalytics();
      };
      
      vm.renderCharts = function() {
        $scope.$broadcast('renderCategoryChart', vm.analytics.categorySpending);
        $scope.$broadcast('renderMonthlyChart', vm.analytics.monthlyTrends);
        $scope.$broadcast('renderCardChart', vm.analytics.cardWiseSpending);
      };
      
      vm.loadAnalytics();
    }]);
})();