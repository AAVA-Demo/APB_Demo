(function() {
  'use strict';
  angular.module('spendingAnalytics').directive('categoryChart', categoryChart);
  function categoryChart() {
    return {
      restrict: 'E',
      scope: {
        analytics: '='
      },
      template: '<div class="chart-wrapper"><h4>Spending Distribution</h4><canvas id="categoryChart" width="300" height="300"></canvas></div>',
      link: function(scope, element) {
        scope.$watch('analytics', function(newVal) {
          if (newVal && newVal.categoryBreakdown && newVal.categoryBreakdown.length > 0) {
            var ctx = document.getElementById('categoryChart').getContext('2d');
            var labels = newVal.categoryBreakdown.map(function(c) { return c.category; });
            var data = newVal.categoryBreakdown.map(function(c) { return c.totalAmount; });
            var colors = newVal.categoryBreakdown.map(function(c) { return c.color; });
            new Chart(ctx, {
              type: 'pie',
              data: {
                labels: labels,
                datasets: [{
                  data: data,
                  backgroundColor: colors
                }]
              },
              options: {
                responsive: true,
                legend: {
                  position: 'bottom'
                }
              }
            });
          }
        });
      }
    };
  }
})();