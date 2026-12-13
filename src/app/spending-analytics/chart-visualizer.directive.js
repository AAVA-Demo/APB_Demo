(function() {
  'use strict';
  angular.module('creditCardApp.spendingAnalytics')
    .directive('chartVisualizer', ['$timeout', function($timeout) {
      return {
        restrict: 'E',
        scope: {
          chartData: '=',
          chartType: '@',
          onCategoryClick: '&'
        },
        template: '<canvas id="{{chartId}}" width="400" height="200"></canvas>',
        link: function(scope, element, attrs) {
          scope.chartId = 'chart-' + Math.random().toString(36).substr(2, 9);
          var chart = null;
          function renderChart() {
            if (!scope.chartData || scope.chartData.length === 0) return;
            $timeout(function() {
              var ctx = document.getElementById(scope.chartId);
              if (!ctx) return;
              if (chart) chart.destroy();
              var labels = [];
              var data = [];
              var backgroundColors = [
                '#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF',
                '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0'
              ];
              if (scope.chartType === 'pie') {
                scope.chartData.forEach(function(item) {
                  labels.push(item.category);
                  data.push(item.totalAmount);
                });
                chart = new Chart(ctx, {
                  type: 'pie',
                  data: {
                    labels: labels,
                    datasets: [{
                      data: data,
                      backgroundColor: backgroundColors
                    }]
                  },
                  options: {
                    responsive: true,
                    onClick: function(evt, item) {
                      if (item.length > 0) {
                        var index = item[0]._index;
                        var category = labels[index];
                        scope.$apply(function() {
                          scope.onCategoryClick({category: category});
                        });
                      }
                    }
                  }
                });
              } else if (scope.chartType === 'line') {
                scope.chartData.forEach(function(item) {
                  labels.push(item.month);
                  data.push(item.totalSpend);
                });
                chart = new Chart(ctx, {
                  type: 'line',
                  data: {
                    labels: labels,
                    datasets: [{
                      label: 'Monthly Spend',
                      data: data,
                      borderColor: '#36A2EB',
                      backgroundColor: 'rgba(54, 162, 235, 0.2)',
                      fill: true
                    }]
                  },
                  options: {
                    responsive: true,
                    scales: {
                      yAxes: [{
                        ticks: {
                          beginAtZero: true
                        }
                      }]
                    }
                  }
                });
              }
            }, 100);
          }
          scope.$on('categoryDataReady', function(event, data) {
            if (scope.chartType === 'pie') {
              scope.chartData = data;
              renderChart();
            }
          });
          scope.$on('monthlyTrendsReady', function(event, data) {
            if (scope.chartType === 'line') {
              scope.chartData = data;
              renderChart();
            }
          });
          scope.$watch('chartData', function(newVal, oldVal) {
            if (newVal && newVal.length > 0) {
              renderChart();
            }
          });
          scope.$on('$destroy', function() {
            if (chart) chart.destroy();
          });
        }
      };
    }]);
})();