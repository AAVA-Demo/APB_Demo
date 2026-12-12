(function() {
  'use strict';
  angular.module('creditCard.analytics')
    .directive('spendingChart', spendingChart);
  spendingChart.$inject = ['TransactionDataService'];
  function spendingChart(TransactionDataService) {
    return {
      restrict: 'A',
      scope: {
        chartData: '=',
        chartType: '@',
        onClick: '='
      },
      link: function(scope, element, attrs) {
        var chart = null;
        var canvas = document.createElement('canvas');
        element.append(canvas);
        scope.$watch('chartData', function(newData) {
          if (newData && newData.length > 0) {
            renderChart(newData);
          }
        }, true);
        function renderChart(data) {
          if (chart) {
            chart.destroy();
          }
          var ctx = canvas.getContext('2d');
          var chartConfig = {};
          if (scope.chartType === 'line') {
            chartConfig = {
              type: 'line',
              data: {
                labels: data.map(function(d) { return d.month; }),
                datasets: [{
                  label: 'Monthly Spend',
                  data: data.map(function(d) { return d.totalSpend; }),
                  borderColor: 'rgb(75, 192, 192)',
                  backgroundColor: 'rgba(75, 192, 192, 0.2)',
                  tension: 0.1
                }]
              },
              options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                  yAxes: [{
                    ticks: {
                      beginAtZero: true
                    }
                  }]
                }
              }
            };
          } else if (scope.chartType === 'pie') {
            chartConfig = {
              type: 'pie',
              data: {
                labels: data.map(function(d) { return d.category; }),
                datasets: [{
                  data: data.map(function(d) { return d.amount; }),
                  backgroundColor: [
                    '#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF',
                    '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0'
                  ]
                }]
              },
              options: {
                responsive: true,
                maintainAspectRatio: false,
                onClick: function(evt, item) {
                  if (item.length > 0 && scope.onClick) {
                    var index = item[0]._index;
                    var category = data[index].category;
                    scope.$apply(function() {
                      scope.onClick(category);
                    });
                  }
                }
              }
            };
          }
          chart = new Chart(ctx, chartConfig);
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