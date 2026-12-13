(function() {
  'use strict';
  angular.module('creditCardApp')
    .directive('chartDirective', [chartDirective]);
  function chartDirective() {
    return {
      restrict: 'E',
      scope: {
        chartData: '=',
        chartType: '@'
      },
      template: '<canvas id="{{chartId}}" width="400" height="300"></canvas>',
      link: function(scope, element, attrs) {
        scope.chartId = 'chart_' + Math.random().toString(36).substr(2, 9);
        scope.$watch('chartData', function(newData) {
          if (newData && newData.length > 0) {
            renderChart(newData, scope.chartType, scope.chartId);
          }
        });
      }
    };
    function renderChart(data, type, chartId) {
      setTimeout(function() {
        var ctx = document.getElementById(chartId);
        if (!ctx) return;
        ctx = ctx.getContext('2d');
        var chartConfig = {};
        if (type === 'pie') {
          chartConfig = {
            type: 'pie',
            data: {
              labels: data.map(function(d) { return d.category; }),
              datasets: [{
                data: data.map(function(d) { return d.amount; }),
                backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0']
              }]
            },
            options: {
              responsive: true,
              maintainAspectRatio: false
            }
          };
        } else if (type === 'line') {
          chartConfig = {
            type: 'line',
            data: {
              labels: data.map(function(d) { return d.month; }),
              datasets: [{
                label: 'Monthly Spend',
                data: data.map(function(d) { return d.totalSpend; }),
                borderColor: '#36A2EB',
                backgroundColor: 'rgba(54, 162, 235, 0.2)',
                fill: true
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
        }
        new Chart(ctx, chartConfig);
      }, 100);
    }
  }
})();