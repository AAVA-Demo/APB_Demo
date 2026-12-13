(function() {
  'use strict';
  angular.module('spendingAnalytics')
    .directive('trendChart', ['$timeout', trendChart]);
  function trendChart($timeout) {
    return {
      restrict: 'E',
      scope: {
        data: '='
      },
      template: '<div class="chart-container"><canvas id="trendChart"></canvas></div>',
      link: function(scope, element) {
        let chart = null;
        scope.$watch('data', function(newData) {
          if (newData && newData.length > 0) {
            $timeout(function() {
              renderChart(newData);
            }, 100);
          }
        });
        function renderChart(data) {
          const canvas = element.find('canvas')[0];
          const ctx = canvas.getContext('2d');
          if (chart) {
            chart.destroy();
          }
          const labels = data.map(d => d.month);
          const values = data.map(d => d.totalSpend);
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
              title: {
                display: true,
                text: 'Monthly Spend Trend'
              },
              scales: {
                yAxes: [{
                  ticks: {
                    beginAtZero: true,
                    callback: function(value) {
                      return '$' + value;
                    }
                  }
                }]
              },
              tooltips: {
                callbacks: {
                  label: function(tooltipItem) {
                    return 'Spend: $' + tooltipItem.yLabel.toFixed(0);
                  }
                }
              }
            }
          });
        }
        scope.$on('$destroy', function() {
          if (chart) {
            chart.destroy();
          }
        });
      }
    };
  }
})();