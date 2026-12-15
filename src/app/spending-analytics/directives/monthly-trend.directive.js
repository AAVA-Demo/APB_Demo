(function() {
  'use strict';
  angular.module('spendingAnalytics').directive('monthlyTrend', [function() {
    return {
      restrict: 'E',
      scope: {
        data: '='
      },
      template: '<div class="chart-container"><h4>Monthly Spend Trends</h4><canvas id="trendChart"></canvas></div>',
      link: function(scope, element) {
        scope.$watch('data', function(newData) {
          if (newData && newData.length > 0) {
            var ctx = element.find('canvas')[0].getContext('2d');
            var labels = newData.map(function(d) { return d.month; });
            var values = newData.map(function(d) { return d.totalSpend; });
            new Chart(ctx, {
              type: 'line',
              data: {
                labels: labels,
                datasets: [{
                  label: 'Monthly Spend',
                  data: values,
                  borderColor: '#007bff',
                  backgroundColor: 'rgba(0, 123, 255, 0.1)',
                  fill: true
                }]
              },
              options: {
                responsive: true,
                maintainAspectRatio: true,
                scales: {
                  yAxes: [{ ticks: { beginAtZero: true, callback: function(value) { return '$' + value.toLocaleString(); } } }]
                }
              }
            });
          }
        });
      }
    };
  }]);
})();