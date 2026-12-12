(function() {
  'use strict';
  angular.module('creditCardApp').directive('chartDirective', [function() {
    return {
      restrict: 'E',
      scope: {
        chartData: '=',
        chartType: '@',
        onCategoryClick: '&'
      },
      template: '<canvas id="myChart" width="400" height="200"></canvas>',
      link: function(scope, element, attrs) {
        var canvas = element.find('canvas')[0];
        var ctx = canvas.getContext('2d');
        var chartInstance = null;
        function renderChart() {
          if (chartInstance) {
            chartInstance.destroy();
          }
          if (!scope.chartData) return;
          var labels = Object.keys(scope.chartData);
          var data = Object.values(scope.chartData);
          var chartConfig = {
            type: scope.chartType || 'bar',
            data: {
              labels: labels,
              datasets: [{
                label: 'Spending',
                data: data,
                backgroundColor: 'rgba(54, 162, 235, 0.6)',
                borderColor: 'rgba(54, 162, 235, 1)',
                borderWidth: 1
              }]
            },
            options: {
              responsive: true,
              onClick: function(evt, activeElements) {
                if (activeElements.length > 0) {
                  var index = activeElements[0]._index;
                  var category = labels[index];
                  scope.$apply(function() {
                    scope.onCategoryClick({ category: category });
                  });
                }
              },
              scales: {
                yAxes: [{
                  ticks: {
                    beginAtZero: true
                  }
                }]
              }
            }
          };
          chartInstance = new Chart(ctx, chartConfig);
        }
        scope.$watch('chartData', function(newVal, oldVal) {
          if (newVal) {
            renderChart();
          }
        }, true);
        scope.$on('$destroy', function() {
          if (chartInstance) {
            chartInstance.destroy();
          }
        });
      }
    };
  }]);
})();