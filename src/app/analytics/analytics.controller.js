angular.module('analytics')
  .controller('AnalyticsController', ['$scope', 'AnalyticsService', 'AuthService', function($scope, AnalyticsService, AuthService) {
    var vm = this;
    vm.analytics = null;
    vm.loading = false;
    vm.error = null;
    vm.selectedCategory = null;
    vm.filters = {};
    vm.init = function() {
      vm.loadAnalytics();
    };
    vm.loadAnalytics = function() {
      vm.loading = true;
      var userId = AuthService.getUserId();
      AnalyticsService.getSpendingAnalytics(userId, vm.filters).then(function(analytics) {
        vm.analytics = analytics;
        vm.loading = false;
        vm.renderCharts();
      }).catch(function(error) {
        vm.error = 'Failed to load analytics data. Please try again.';
        vm.loading = false;
      });
    };
    vm.renderCharts = function() {
      $scope.$broadcast('renderCategoryChart', vm.analytics.categorySpend);
      $scope.$broadcast('renderTrendChart', vm.analytics.monthlyTrend);
    };
    vm.applyFilter = function(category) {
      vm.selectedCategory = category;
      vm.filters.category = category;
      vm.loadAnalytics();
    };
    vm.clearFilter = function() {
      vm.selectedCategory = null;
      vm.filters = {};
      vm.loadAnalytics();
    };
    vm.init();
  }]);