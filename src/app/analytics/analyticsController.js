(function() {
  'use strict';
  angular.module('analyticsModule')
    .controller('AnalyticsController', ['$scope', 'AnalyticsService', 'AuthService', 'AggregationFactory', function($scope, AnalyticsService, AuthService, AggregationFactory) {
      const vm = this;
      vm.analytics = {};
      vm.loading = true;
      vm.error = null;
      vm.chartData = [];
      vm.chartLabels = [];
      vm.chartOptions = { responsive: true, maintainAspectRatio: false };
      function init() {
        AuthService.authenticate().then(function(auth) {
          loadAnalytics(auth.userId);
        }).catch(function(err) {
          vm.error = 'Authentication failed';
          vm.loading = false;
        });
      }
      function loadAnalytics(userId) {
        AnalyticsService.getSpendingAnalytics(userId).then(function(data) {
          vm.analytics = data;
          $scope.analytics = data;
          vm.chartLabels = data.categoryBreakdown.map(c => c.category);
          vm.chartData = data.categoryBreakdown.map(c => c.totalAmount);
          vm.loading = false;
        }).catch(function(err) {
          vm.error = 'Failed to load analytics';
          vm.loading = false;
        });
      }
      vm.onChartClick = function(points, evt) {
        if (points && points.length > 0) {
          const index = points[0]._index;
          const category = vm.chartLabels[index];
          alert('Category: ' + category + '\nAmount: ₹' + vm.chartData[index]);
        }
      };
      init();
    }]);
})();