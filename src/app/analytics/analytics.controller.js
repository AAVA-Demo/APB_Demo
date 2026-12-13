angular.module('creditCardApp.analytics')
  .controller('AnalyticsController', ['$scope', 'AnalyticsService', 'DashboardService', function($scope, AnalyticsService, DashboardService) {
    var vm = this;
    vm.analyticsData = {};
    vm.loading = true;
    vm.error = null;
    vm.dateRange = {
      startDate: new Date(new Date().setMonth(new Date().getMonth() - 6)).toISOString().split('T')[0],
      endDate: new Date().toISOString().split('T')[0]
    };
    vm.selectedCategory = null;
    vm.categoryTransactions = [];
    vm.loadAnalytics = function() {
      vm.loading = true;
      AnalyticsService.getSpendingAnalytics(vm.dateRange)
        .then(function(data) {
          vm.analyticsData = data;
          vm.loading = false;
        })
        .catch(function(error) {
          vm.error = 'Failed to load analytics data. Please try again.';
          vm.loading = false;
        });
    };
    vm.filterByCategory = function(category) {
      vm.selectedCategory = category;
      AnalyticsService.getTransactionsByCategory(category, vm.dateRange)
        .then(function(transactions) {
          vm.categoryTransactions = transactions;
        })
        .catch(function(error) {
          vm.error = 'Failed to load category transactions.';
        });
    };
    vm.clearCategoryFilter = function() {
      vm.selectedCategory = null;
      vm.categoryTransactions = [];
    };
    vm.loadAnalytics();
  }]);