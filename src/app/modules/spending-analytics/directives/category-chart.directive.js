(function() {
  'use strict';
  angular.module('spendingAnalytics.module')
    .directive('categoryChart', ['TransactionCategorizationFactory', function(TransactionCategorizationFactory) {
      return {
        restrict: 'E',
        scope: {
          chartData: '=',
          chartType: '@'
        },
        template: '<canvas id="categoryChart" class="chart chart-pie" chart-data="data" chart-labels="labels" chart-colors="colors" chart-options="options"></canvas>',
        link: function(scope, element, attrs) {
          scope.labels = [];
          scope.data = [];
          scope.colors = [];
          scope.options = {
            responsive: true,
            maintainAspectRatio: false,
            legend: {display: true, position: 'right'},
            tooltips: {
              callbacks: {
                label: function(tooltipItem, data) {
                  const label = data.labels[tooltipItem.index] || '';
                  const value = data.datasets[0].data[tooltipItem.index] || 0;
                  return label + ': $' + value.toFixed(2);
                }
              }
            }
          };
          scope.$watch('chartData', function(newData) {
            if (newData && newData.categorySummaries) {
              scope.labels = [];
              scope.data = [];
              scope.colors = [];
              newData.categorySummaries.forEach(function(summary) {
                if (summary.totalSpent > 0) {
                  scope.labels.push(summary.category);
                  scope.data.push(summary.totalSpent);
                  const metadata = TransactionCategorizationFactory.getCategoryMetadata(summary.category);
                  scope.colors.push(metadata.color);
                }
              });
            }
          }, true);
        }
      };
    }]);
})();