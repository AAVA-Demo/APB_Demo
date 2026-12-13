(function() {
  'use strict';
  angular.module('app.analytics')
    .directive('spendingChart', [function() {
      return {
        restrict: 'E',
        scope: {
          chartType: '@',
          chartData: '=',
          chartTitle: '@'
        },
        template: '<div class="chart-container">' +
          '<h4>{{chartTitle}}</h4>' +
          '<canvas id="{{chartId}}"></canvas>' +
          '</div>',
        link: function(scope, element) {
          scope.chartId = 'chart-' + Math.random().toString(36).substr(2, 9);
          var chartInstance = null;
          function renderChart() {
            var canvas = element.find('canvas')[0];
            if (!canvas) return;
            var ctx = canvas.getContext('2d');
            if (chartInstance) {
              chartInstance.destroy();
            }
            if (scope.chartType === 'pie' && scope.chartData) {
              var labels = _.map(scope.chartData, 'category');
              var data = _.map(scope.chartData, 'totalAmount');
              chartInstance = new Chart(ctx, {
                type: 'pie',
                data: {
                  labels: labels,
                  datasets: [{
                    data: data,
                    backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0']
                  }]
                },
                options: {
                  responsive: true,
                  maintainAspectRatio: false
                }
              });
            } else if (scope.chartType === 'bar' && scope.chartData) {
              var labels = _.map(scope.chartData, 'month');
              var data = _.map(scope.chartData, 'totalSpend');
              chartInstance = new Chart(ctx, {
                type: 'bar',
                data: {
                  labels: labels,
                  datasets: [{
                    label: 'Monthly Spend',
                    data: data,
                    backgroundColor: '#36A2EB'
                  }]
                },
                options: {
                  responsive: true,
                  maintainAspectRatio: false,
                  scales: {
                    y: { beginAtZero: true }
                  }
                }
              });
            } else if (scope.chartType === 'doughnut' && scope.chartData) {
              var labels = _.map(scope.chartData, 'cardName');
              var data = _.map(scope.chartData, 'totalSpend');
              chartInstance = new Chart(ctx, {
                type: 'doughnut',
                data: {
                  labels: labels,
                  datasets: [{
                    data: data,
                    backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56']
                  }]
                },
                options: {
                  responsive: true,
                  maintainAspectRatio: false
                }
              });
            }
          }
          scope.$watch('chartData', function(newVal) {
            if (newVal) {
              renderChart();
            }
          });
          scope.$on('renderCategoryChart', function(event, data) {
            if (scope.chartType === 'pie') {
              scope.chartData = data;
              renderChart();
            }
          });
          scope.$on('renderMonthlyChart', function(event, data) {
            if (scope.chartType === 'bar') {
              scope.chartData = data;
              renderChart();
            }
          });
          scope.$on('renderCardChart', function(event, data) {
            if (scope.chartType === 'doughnut') {
              scope.chartData = data;
              renderChart();
            }
          });
          scope.$on('$destroy', function() {
            if (chartInstance) {
              chartInstance.destroy();
            }
          });
        }
      };
    }]);
})();