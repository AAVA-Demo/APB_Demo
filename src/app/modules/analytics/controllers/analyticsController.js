(function() {
  'use strict';
  angular.module('analytics.module')
    .controller('analyticsController', ['analyticsService', 'authService', 'categoryFactory', '$scope', '$filter', function(analyticsService, authService, categoryFactory, $scope, $filter) {
      const vm = this;
      vm.analytics = {};
      vm.loading = true;
      vm.selectedPeriod = 12;
      vm.selectedCategory = null;
      vm.categories = categoryFactory.getCategories();
      vm.chartLabels = [];
      vm.chartData = [];
      vm.chartColors = [];
      vm.trendLabels = [];
      vm.trendData = [[]];
      vm.loadAnalytics = () => {
        vm.loading = true;
        const userId = authService.getUserId();
        analyticsService.getSpendingAnalytics(userId, vm.selectedPeriod).then(analytics => {
          vm.analytics = analytics;
          vm.chartLabels = analytics.categoryBreakdown.map(c => c.category);
          vm.chartData = analytics.categoryBreakdown.map(c => c.amount);
          vm.chartColors = analytics.categoryBreakdown.map(c => {
            const cat = vm.categories.find(cat => cat.categoryName === c.category);
            return cat ? cat.color : '#95a5a6';
          });
          vm.trendLabels = analytics.monthlyTrends.map(m => m.month);
          vm.trendData = [analytics.monthlyTrends.map(m => m.amount)];
          vm.loading = false;
          $scope.$apply();
        }).catch(err => {
          console.error('Error loading analytics:', err);
          vm.loading = false;
          $scope.$apply();
        });
      };
      vm.filterByCategory = (category) => {
        vm.selectedCategory = category;
      };
      vm.changePeriod = (months) => {
        vm.selectedPeriod = months;
        vm.loadAnalytics();
      };
      vm.loadAnalytics();
    }]);
})();