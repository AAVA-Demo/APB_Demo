(function() {
  'use strict';
  angular.module('creditCardApp')
    .directive('trendChart', trendChart);
  function trendChart() {
    return {
      restrict: 'E',
      scope: {
        chartData: '='
      },
      template: '<canvas id="trendChart" width="400" height="200"></canvas>',
      link: function(scope, element, attrs) {
        var ctx = element.find('canvas')[0].getContext('2d');
        var chart = null;
        scope.$watch('chartData', function(newData) {
          if (newData && newData.length > 0) {
            renderChart(newData);
          }
        }, true);
        function renderChart(data) {
          var labels = data.map(function(item) { return item.month; });
          var amounts = data.map(function(item) { return item.totalSpend; });
          if (chart) {
            chart.destroy();
          }
          chart = new Chart(ctx, {
            type: 'line',
            data: {
              labels: labels,
              datasets: [{
                label: 'Monthly Spend',
                data: amounts,
                backgroundColor: 'rgba(54, 162, 235, 0.2)',
                borderColor: 'rgba(54, 162, 235, 1)',
                borderWidth: 2,
                fill: true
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
      }
    };
  }
})();