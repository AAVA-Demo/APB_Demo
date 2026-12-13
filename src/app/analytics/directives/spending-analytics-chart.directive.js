(function() {
  'use strict';
  angular.module('creditCardApp').directive('spendingAnalyticsChart', ['$window', function($window) {
    return {
      restrict: 'E',
      scope: {
        chartData: '=',
        chartType: '@'
      },
      template: '<div class="panel panel-default">' +
                '  <div class="panel-heading">' +
                '    <h4>{{chartType === "pie" ? "Category Distribution" : "Spending by Category"}}</h4>' +
                '  </div>' +
                '  <div class="panel-body">' +
                '    <canvas id="{{canvasId}}" width="400" height="300"></canvas>' +
                '  </div>' +
                '</div>',
      link: function(scope, element, attrs) {
        scope.canvasId = 'chart-' + Math.random().toString(36).substr(2, 9);
        var chart = null;
        scope.$watch('chartData', function(newData) {
          if (newData && newData.length > 0) {
            renderChart(newData);
          }
        }, true);
        function renderChart(data) {
          var canvas = element.find('canvas')[0];
          if (!canvas) return;
          var ctx = canvas.getContext('2d');
          if (chart) {
            chart.destroy();
          }
          var labels = data.map(function(item) { return item.category; });
          var values = data.map(function(item) { return item.totalAmount; });
          var colors = ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0'];
          var chartConfig = {
            type: scope.chartType || 'pie',
            data: {
              labels: labels,
              datasets: [{
                data: values,
                backgroundColor: colors,
                borderWidth: 1
              }]
            },
            options: {
              responsive: true,
              maintainAspectRatio: true,
              legend: {
                display: true,
                position: 'bottom'
              },
              tooltips: {
                callbacks: {
                  label: function(tooltipItem, data) {
                    var label = data.labels[tooltipItem.index] || '';
                    var value = data.datasets[0].data[tooltipItem.index];
                    return label + ': ₹' + value.toFixed(2);
                  }
                }
              }
            }
          };
          chart = new Chart(ctx, chartConfig);
        }
        scope.$on('$destroy', function() {
          if (chart) {
            chart.destroy();
          }
        });
      }
    };
  }]);
})();