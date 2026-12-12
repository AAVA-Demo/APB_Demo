(function() {
  'use strict';
  angular.module('creditCardApp.analytics')
    .directive('categorySpendingChart', ['ChartConfigFactory', function(ChartConfigFactory) {
      return {
        restrict: 'E',
        scope: {
          chartData: '='
        },
        template: '<div class="chart-container">' +
                  '  <h4>Category-wise Spending</h4>' +
                  '  <canvas id="categoryChart" class="chart chart-doughnut" ' +
                  '          chart-data="data" chart-labels="labels" chart-colors="colors" ' +
                  '          chart-options="options"></canvas>' +
                  '  <div class="legend" style="margin-top:20px;">' +
                  '    <div ng-repeat="item in chartData" style="margin-bottom:10px;">' +
                  '      <span style="display:inline-block; width:20px; height:20px; background-color:{{colors[$index].backgroundColor}}; margin-right:10px;"></span>' +
                  '      <strong>{{item.category}}</strong>: {{item.amount | currency}} ({{item.percentage}}%)' +
                  '    </div>' +
                  '  </div>' +
                  '</div>',
        link: function(scope, element, attrs) {
          scope.labels = [];
          scope.data = [];
          scope.colors = ChartConfigFactory.getCategoryColors();
          scope.options = ChartConfigFactory.getDoughnutOptions();
          scope.$watch('chartData', function(newData) {
            if (newData && newData.length > 0) {
              scope.labels = newData.map(function(item) { return item.category; });
              scope.data = newData.map(function(item) { return item.amount; });
            }
          }, true);
        }
      };
    }]);
})();