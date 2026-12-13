(function() {
  'use strict';
  angular.module('app.analytics').directive('trendChart', [function() {
    return {
      restrict: 'E',
      scope: {
        data: '='
      },
      template: '<canvas id="trendChart" width="400" height="300"></canvas>',
      link: function(scope, element) {
        let chart = null;
        scope.$watch('data', function(newData) {
          if (newData && newData.length > 0) {
            const ctx = element.find('canvas')[0].getContext('2d');
            const labels = newData.map(function(item) { return item.month; });
            const values = newData.map(function(item) { return item.totalSpend; });
            if (chart) {
              chart.destroy();
            }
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
                        return '$' + value.toLocaleString();
                      }
                    }
                  }]
                },
                tooltips: {
                  callbacks: {
                    label: function(tooltipItem) {
                      return 'Spend: $' + tooltipItem.yLabel.toLocaleString();
                    }
                  }
                }
              }
            });
          }
        }, true);
        scope.$on('$destroy', function() {
          if (chart) {
            chart.destroy();
          }
        });
      }
    };
  }]);
})();