(function() {
  'use strict';
  angular.module('analyticsModule').controller('analyticsController', ['analyticsService', '$scope', '$filter', '$timeout', function(analyticsService, $scope, $filter, $timeout) {
    var vm = this;
    vm.analytics = null;
    vm.filteredTransactions = [];
    vm.selectedCategory = null;
    vm.loading = true;
    vm.error = null;
    vm.categories = ['All', 'Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
    vm.filterByCategory = function(category) {
      vm.selectedCategory = category === 'All' ? null : category;
      if (vm.selectedCategory) {
        vm.filteredTransactions = $filter('categoryFilter')(vm.analytics.transactionHistory, vm.selectedCategory);
      } else {
        vm.filteredTransactions = vm.analytics.transactionHistory;
      }
    };
    analyticsService.getSpendingAnalytics({}).then(function(data) {
      vm.analytics = data;
      vm.filteredTransactions = data.transactionHistory;
      vm.loading = false;
      $timeout(function() {
        vm.renderChart();
      }, 100);
      $scope.$apply();
    }, function(err) {
      vm.error = 'Failed to load analytics data';
      vm.loading = false;
      $scope.$apply();
    });
    vm.renderChart = function() {
      var ctx = document.getElementById('categoryChart');
      if (ctx && vm.analytics) {
        var labels = vm.analytics.categoryBreakdown.map(function(c) { return c.category; });
        var data = vm.analytics.categoryBreakdown.map(function(c) { return c.totalAmount; });
        new Chart(ctx, {
          type: 'doughnut',
          data: {
            labels: labels,
            datasets: [{
              data: data,
              backgroundColor: ['#e74c3c', '#3498db', '#2ecc71', '#f39c12', '#9b59b6', '#1abc9c', '#e67e22', '#34495e', '#95a5a6']
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            legend: { position: 'right' },
            onClick: function(evt, item) {
              if (item.length > 0) {
                var index = item[0]._index;
                var category = labels[index];
                $scope.$apply(function() {
                  vm.filterByCategory(category);
                });
              }
            }
          }
        });
      }
    };
  }]);
})();