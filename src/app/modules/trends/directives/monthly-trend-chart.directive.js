(function() {
  'use strict';
  angular.module('creditCard.trends')
    .directive('monthlyTrendChart', [function() {
      return {
        restrict: 'E',
        scope: {
          data: '='
        },
        template: '<div class="chart-container"><canvas id="monthlyTrendChart"></canvas></div>',
        link: function(scope, element) {
          var chart = null;
          scope.$watch('data', function(newData) {
            if (!newData || !newData.aggregatedTrend) return;
            var ctx = element.find('canvas')[0].getContext('2d');
            var labels = [];
            var amounts = [];
            newData.aggregatedTrend.forEach(function(ms) {
              labels.push(ms.month);
              amounts.push(ms.amount);
            });
            if (chart) chart.destroy();
            chart = new Chart(ctx, {
              type: 'line',
              data: {
                labels: labels,
                datasets: [{
                  label: 'Monthly Spend Trend',
                  data: amounts,
                  borderColor: '#007bff',
                  backgroundColor: 'rgba(0,123,255,0.1)',
                  fill: true
                }]
              },
              options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                  yAxes: [{
                    ticks: { beginAtZero: true }
                  }]
                }
              }
            });
          });
          scope.$on('$destroy', function() {
            if (chart) chart.destroy();
          });
        }
      };
    }]);
})();