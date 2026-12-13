(function() {
  'use strict';
  angular.module('analyticsModule').directive('trendChart', [function() {
    return {
      restrict: 'E',
      scope: {
        trends: '='
      },
      template: '<canvas id="trend-chart-{{$id}}" width="400" height="200"></canvas>',
      link: function(scope, element, attrs) {
        var ctx = element.find('canvas')[0].getContext('2d');
        scope.$watch('trends', function(trends) {
          if (trends && trends.length > 0 && ctx) {
            var labels = trends.map(function(t) { return t.month; });
            var data = trends.map(function(t) { return t.totalSpend; });
            new Chart(ctx, {
              type: 'line',
              data: {
                labels: labels,
                datasets: [{
                  label: 'Monthly Spend',
                  data: data,
                  borderColor: 'rgb(75, 192, 192)',
                  backgroundColor: 'rgba(75, 192, 192, 0.2)',
                  tension: 0.1
                }]
              },
              options: {
                responsive: true,
                maintainAspectRatio: true,
                scales: {
                  y: { beginAtZero: true }
                }
              }
            });
          }
        });
      }
    };
  }]);
})();