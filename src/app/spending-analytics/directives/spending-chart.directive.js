(function() {
  'use strict';
  angular.module('spendingAnalytics').directive('spendingChart', [function() {
    return {
      restrict: 'E',
      scope: {
        data: '='
      },
      template: '<div class="chart-container"><h4>Category-Wise Spending</h4><canvas id="categoryChart"></canvas></div>',
      link: function(scope, element) {
        scope.$watch('data', function(newData) {
          if (newData && newData.length > 0) {
            var ctx = element.find('canvas')[0].getContext('2d');
            var labels = newData.map(function(d) { return d.category; });
            var values = newData.map(function(d) { return d.totalAmount; });
            var colors = ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0'];
            new Chart(ctx, {
              type: 'pie',
              data: {
                labels: labels,
                datasets: [{
                  data: values,
                  backgroundColor: colors
                }]
              },
              options: {
                responsive: true,
                maintainAspectRatio: true,
                legend: { position: 'bottom' }
              }
            });
          }
        });
      }
    };
  }]);
})();