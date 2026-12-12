(function() {
  'use strict';
  angular.module('analyticsModule')
    .directive('spendingChart', [function() {
      return {
        restrict: 'E',
        scope: {
          chartData: '=',
          chartType: '@',
          chartTitle: '@'
        },
        template: '<div class="chart-container">' +
                  '<h4>{{chartTitle}}</h4>' +
                  '<canvas id="{{chartId}}" class="chart chart-{{chartType}}" ' +
                  'chart-data="chartDataValues" chart-labels="chartLabels" ' +
                  'chart-series="chartSeries" chart-options="chartOptions" ' +
                  'chart-colors="chartColors"></canvas>' +
                  '</div>',
        link: function(scope, element, attrs) {
          scope.chartId = 'chart-' + Math.random().toString(36).substr(2, 9);
          scope.chartLabels = [];
          scope.chartDataValues = [];
          scope.chartSeries = [];
          scope.chartColors = [
            '#3498db', '#e74c3c', '#2ecc71', '#f39c12', '#9b59b6',
            '#1abc9c', '#34495e', '#e67e22', '#95a5a6'
          ];
          scope.chartOptions = {
            responsive: true,
            maintainAspectRatio: true,
            legend: { display: true, position: 'bottom' },
            onClick: function(event, activeElements) {
              if (activeElements.length > 0) {
                const index = activeElements[0]._index;
                console.log('Chart clicked:', scope.chartLabels[index]);
              }
            }
          };
          scope.$watch('chartData', function(newData) {
            if (!newData) return;
            if (scope.chartType === 'pie' || scope.chartType === 'doughnut') {
              scope.chartLabels = newData.map(function(item) { return item.category; });
              scope.chartDataValues = newData.map(function(item) { return item.totalSpend; });
            } else if (scope.chartType === 'line' || scope.chartType === 'bar') {
              scope.chartLabels = newData.map(function(item) { return item.month; });
              scope.chartDataValues = [newData.map(function(item) { return item.totalSpend; })];
              scope.chartSeries = ['Monthly Spend'];
            }
          }, true);
        }
      };
    }]);
})();