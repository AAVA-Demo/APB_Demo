(function() {
  'use strict';
  angular.module('creditCardApp')
    .directive('categoryChart', categoryChart);
  function categoryChart() {
    return {
      restrict: 'E',
      scope: {
        chartData: '='
      },
      template: '<canvas id="categoryChart" width="400" height="400"></canvas>',
      link: function(scope, element, attrs) {
        var ctx = element.find('canvas')[0].getContext('2d');
        var chart = null;
        scope.$watch('chartData', function(newData) {
          if (newData && newData.length > 0) {
            renderChart(newData);
          }
        }, true);
        function renderChart(data) {
          var labels = data.map(function(item) { return item.category; });
          var amounts = data.map(function(item) { return item.totalAmount; });
          var colors = ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0'];
          if (chart) {
            chart.destroy();
          }
          chart = new Chart(ctx, {
            type: 'pie',
            data: {
              labels: labels,
              datasets: [{
                data: amounts,
                backgroundColor: colors,
                hoverBackgroundColor: colors
              }]
            },
            options: {
              responsive: true,
              maintainAspectRatio: true,
              legend: {
                position: 'bottom'
              },
              tooltips: {
                callbacks: {
                  label: function(tooltipItem, data) {
                    var label = data.labels[tooltipItem.index] || '';
                    var value = data.datasets[0].data[tooltipItem.index];
                    return label + ': $' + value.toFixed(2);
                  }
                }
              }
            }
          });
        }
      }
    };
  }
})();