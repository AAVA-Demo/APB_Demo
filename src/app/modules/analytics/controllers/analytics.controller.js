(function() {
  'use strict';
  angular.module('app.analytics')
    .controller('AnalyticsController', ['AnalyticsService', '$scope', '$filter', function(AnalyticsService, $scope, $filter) {
      var vm = this;
      vm.analytics = null;
      vm.loading = true;
      vm.error = null;
      vm.selectedCategory = null;
      vm.selectedCard = null;
      function loadAnalytics() {
        vm.loading = true;
        AnalyticsService.getSpendingAnalytics('user-123', {})
          .then(function(analytics) {
            vm.analytics = analytics;
            vm.loading = false;
            renderCharts();
          })
          .catch(function(error) {
            vm.error = 'Failed to load analytics data';
            vm.loading = false;
          });
      }
      function renderCharts() {
        if (vm.analytics && vm.analytics.categorySpending) {
          $scope.$broadcast('renderCategoryChart', vm.analytics.categorySpending);
        }
        if (vm.analytics && vm.analytics.monthlyTrends) {
          $scope.$broadcast('renderMonthlyChart', vm.analytics.monthlyTrends);
        }
        if (vm.analytics && vm.analytics.cardWiseSpend) {
          $scope.$broadcast('renderCardChart', vm.analytics.cardWiseSpend);
        }
      }
      vm.filterByCategory = function(category) {
        vm.selectedCategory = category;
        renderCharts();
      };
      vm.filterByCard = function(card) {
        vm.selectedCard = card;
        renderCharts();
      };
      loadAnalytics();
    }]);
})();