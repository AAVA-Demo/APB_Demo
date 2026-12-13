(function() {
  'use strict';
  angular.module('creditCard.analytics')
    .controller('AnalyticsController', ['$scope', '$filter', 'AnalyticsEngineService', function($scope, $filter, AnalyticsEngineService) {
      var vm = this;
      vm.loading = true;
      vm.error = null;
      vm.categoryData = [];
      vm.trendData = [];
      vm.startDate = new Date();
      vm.startDate.setMonth(vm.startDate.getMonth() - 3);
      vm.endDate = new Date();
      vm.monthsToShow = 6;
      function init() {
        loadCategorySpending();
        loadMonthlyTrends();
      }
      function loadCategorySpending() {
        var startDateStr = $filter('date')(vm.startDate, 'yyyy-MM-dd');
        var endDateStr = $filter('date')(vm.endDate, 'yyyy-MM-dd');
        AnalyticsEngineService.getCategorySpending(startDateStr, endDateStr)
          .then(function(categorySpending) {
            vm.categoryData = categorySpending;
            $scope.categoryData = categorySpending;
            vm.loading = false;
          })
          .catch(function(error) {
            vm.error = 'Failed to load category spending data. Please try again.';
            vm.loading = false;
          });
      }
      function loadMonthlyTrends() {
        AnalyticsEngineService.getMonthlyTrends(vm.monthsToShow)
          .then(function(trends) {
            vm.trendData = trends;
            $scope.trendData = trends;
          })
          .catch(function(error) {
            console.error('Failed to load monthly trends', error);
          });
      }
      vm.refreshData = function() {
        vm.loading = true;
        loadCategorySpending();
        loadMonthlyTrends();
      };
      init();
    }]);
})();