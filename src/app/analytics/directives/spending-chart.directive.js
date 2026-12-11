(function() {
  'use strict';
  angular.module('app.analytics')
    .directive('spendingChart', [function() {
      return {
        restrict: 'E',
        scope: {
          chartType: '@',
          chartData: '='
        },
        template: '<div class="chart-container"><canvas id="{{canvasId}}"></canvas></div>',
        link: function(scope, element, attrs) {
          scope.canvasId = 'chart-' + Math.random().toString(36).substr(2, 9);
          var chart = null;
          scope.$on('updateCharts', function(event, data) {
            var filteredData = data.categorySpending;
            if (data.selectedCategories && data.selectedCategories.length > 0) {
              filteredData = filteredData.filter(function(cat) {
                return data.selectedCategories.indexOf(cat.category) > -1;
              });
            }
            var labels = filteredData.map(function(c) { return c.category; });
            var values = filteredData.map(function(c) { return c.totalSpend; });
            var ctx = document.getElementById(scope.canvasId);
            if (ctx) {
              if (chart) {
                chart.destroy();
              }
              chart = new Chart(ctx, {
                type: scope.chartType || 'bar',
                data: {
                  labels: labels,
                  datasets: [{
                    label: 'Spending by Category',
                    data: values,
                    backgroundColor: ['#3498db', '#2ecc71', '#f39c12', '#e74c3c', '#9b59b6', '#1abc9c', '#34495e', '#e67e22', '#95a5a6']
                  }]
                },
                options: {
                  responsive: true,
                  plugins: {
                    legend: { display: scope.chartType === 'pie' }
                  }
                }
              });
            }
          });
        }
      };
    }]);
})();