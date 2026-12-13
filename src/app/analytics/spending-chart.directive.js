(function() {
  'use strict';
  angular.module('creditCardApp').directive('spendingChart', [function() {
    return {
      restrict: 'E',
      scope: {
        chartType: '=',
        chartData: '=',
        chartTitle: '='
      },
      template: '<canvas id="chart-{{ $id }}" width="400" height="200"></canvas>',
      link: function(scope, element) {
        scope.$watch('chartData', function(newData) {
          if (!newData) return;
          const canvas = element.find('canvas')[0];
          const ctx = canvas.getContext('2d');
          let labels, data;
          if (Array.isArray(newData)) {
            labels = newData.map(function(item) { return item.month; });
            data = newData.map(function(item) { return item.amount; });
          } else {
            labels = Object.keys(newData);
            data = Object.values(newData);
          }
          new Chart(ctx, {
            type: scope.chartType,
            data: {
              labels: labels,
              datasets: [{
                label: scope.chartTitle,
                data: data,
                backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0'],
                borderColor: '#fff',
                borderWidth: 1
              }]
            },
            options: {
              responsive: true,
              maintainAspectRatio: true,
              legend: { display: scope.chartType === 'pie' },
              scales: scope.chartType !== 'pie' ? {
                yAxes: [{ ticks: { beginAtZero: true } }]
              } : {}
            }
          });
        });
      }
    };
  }]);
})();