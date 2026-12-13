(function() {
  'use strict';
  angular.module('creditCardApp')
    .directive('chartDirective', [function() {
      return {
        restrict: 'A',
        scope: {
          chartData: '=',
          chartId: '@'
        },
        link: function(scope, element, attrs) {
          let chart = null;
          scope.$watch('chartData', function(newData) {
            if (newData && newData.labels && newData.data) {
              if (chart) {
                chart.destroy();
              }
              const ctx = element[0].getContext('2d');
              const chartType = newData.type || 'bar';
              chart = new Chart(ctx, {
                type: chartType,
                data: {
                  labels: newData.labels,
                  datasets: [{
                    label: 'Spending',
                    data: newData.data,
                    backgroundColor: chartType === 'pie' ? [
                      '#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF',
                      '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0'
                    ] : 'rgba(54, 162, 235, 0.2)',
                    borderColor: chartType === 'pie' ? '#fff' : 'rgba(54, 162, 235, 1)',
                    borderWidth: 1
                  }]
                },
                options: {
                  responsive: true,
                  maintainAspectRatio: true,
                  legend: {
                    display: chartType === 'pie'
                  },
                  scales: chartType !== 'pie' ? {
                    yAxes: [{
                      ticks: {
                        beginAtZero: true
                      }
                    }]
                  } : {}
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