(function() {
  'use strict';
  angular.module('spendingAnalyticsModule')
    .directive('monthlyTrend', monthlyTrend);
  monthlyTrend.$inject = ['$timeout'];
  function monthlyTrend($timeout) {
    return {
      restrict: 'E',
      scope: {
        data: '='
      },
      template: '<div class="chart-container"><canvas id="monthlyTrendCanvas"></canvas></div>',
      link: function(scope, element, attrs) {
        var chart = null;
        var canvas = element.find('canvas')[0];
        function renderChart() {
          if (chart) {
            chart.destroy();
          }
          if (!scope.data || !scope.data.length) return;
          var labels = scope.data.map(function(m) { return m.month; });
          var values = scope.data.map(function(m) { return m.totalSpend; });
          var ctx = canvas.getContext('2d');
          chart = new Chart(ctx, {
            type: 'line',
            data: {
              labels: labels,
              datasets: [{
                label: 'Monthly Spend',
                data: values,
                borderColor: '#36A2EB',
                backgroundColor: 'rgba(54, 162, 235, 0.2)',
                fill: true,
                tension: 0.4
              }]
            },
            options: {
              responsive: true,
              maintainAspectRatio: true,
              scales: {
                yAxes: [{
                  ticks: {
                    beginAtZero: true,
                    callback: function(value) {
                      return '$' + value.toFixed(0);
                    }
                  }
                }]
              },
              tooltips: {
                callbacks: {
                  label: function(tooltipItem) {
                    return 'Spend: $' + tooltipItem.yLabel.toFixed(2);
                  }
                }
              }
            }
          });
        }
        scope.$watch('data', function(newVal) {
          if (newVal) {
            $timeout(renderChart, 100);
          }
        });
        scope.$on('$destroy', function() {
          if (chart) {
            chart.destroy();
          }
        });
      }
    };
  }
})();