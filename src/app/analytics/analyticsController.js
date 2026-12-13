(function() {
  'use strict';
  angular.module('app.analytics')
  .controller('AnalyticsController', ['$scope', '$timeout', 'analyticsService', 'analyticsEngine', 'authService', function($scope, $timeout, analyticsService, analyticsEngine, authService) {
    const vm = this;
    vm.loading = true;
    vm.categorySpending = [];
    vm.monthlyTrends = [];
    vm.cardWiseSpending = [];
    vm.selectedCategory = null;
    function loadAnalytics() {
      const userId = authService.getUserId();
      analyticsService.getTransactionData(userId, { months: 12 })
        .then(function(transactions) {
          vm.categorySpending = analyticsEngine.aggregateByCategory(transactions);
          vm.monthlyTrends = analyticsEngine.calculateMonthlyTrends(transactions);
          vm.cardWiseSpending = analyticsEngine.aggregateByCard(transactions);
          vm.loading = false;
          $scope.$apply();
          $timeout(function() {
            $scope.$broadcast('renderCharts');
          }, 100);
        })
        .catch(function(error) {
          console.error('Analytics load error:', error);
          vm.loading = false;
          $scope.$apply();
        });
    }
    vm.filterByCategory = function(category) {
      vm.selectedCategory = category;
      loadAnalytics();
    };
    loadAnalytics();
  }]);
})();