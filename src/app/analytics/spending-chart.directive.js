(function() {
  'use strict';
  angular.module('creditCard.analytics')
    .directive('spendingChart', spendingChart);
  spendingChart.$inject = ['$timeout'];
  function spendingChart($timeout) {
    return {
      restrict: 'A',
      scope: {
        chartData: '=',
        chartType: '@',
        chartLabelKey: '@',
        chartValueKey: '@'
      },
      link: function(scope, element) {
        let chart = null;
        scope.$watch('chartData', function(newData) {
          if (newData && Array.isArray(newData) && newData.length > 0) {
            $timeout(function() {
              renderChart(newData);
            }, 100);
          }
        }, true);
        function renderChart(data) {
          if (chart) {
            chart.destroy();
          }
          const ctx = element[0].getContext('2d');
          const labels = data.map(function(item) {
            return item[scope.chartLabelKey];
          });
          const values = data.map(function(item) {
            return item[scope.chartValueKey];
          });
          const chartType = scope.chartType || 'bar';
          const config = {
            type: chartType,
            data: {
              labels: labels,
              datasets: [{
                label: 'Spending',
                data: values,
                backgroundColor: chartType === 'pie' ? generateColors(data.length) : 'rgba(54, 162, 235, 0.6)',
                borderColor: 'rgba(54, 162, 235, 1)',
                borderWidth: 1
              }]
            },
            options: {
              responsive: true,
              maintainAspectRatio: false,
              scales: chartType !== 'pie' ? {
                yAxes: [{
                  ticks: {
                    beginAtZero: true
                  }
                }]
              } : {}
            }
          };
          chart = new Chart(ctx, config);
        }
        function generateColors(count) {
          const colors = [
            'rgba(255, 99, 132, 0.6)',
            'rgba(54, 162, 235, 0.6)',
            'rgba(255, 206, 86, 0.6)',
            'rgba(75, 192, 192, 0.6)',
            'rgba(153, 102, 255, 0.6)',
            'rgba(255, 159, 64, 0.6)',
            'rgba(199, 199, 199, 0.6)',
            'rgba(83, 102, 255, 0.6)',
            'rgba(255, 99, 255, 0.6)'
          ];
          return colors.slice(0, count);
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