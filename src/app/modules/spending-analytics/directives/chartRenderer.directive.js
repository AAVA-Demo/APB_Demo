(function() {
  'use strict';
  angular.module('spendingAnalytics.module')
    .directive('chartRenderer', ['CategoryMappingFactory', chartRenderer]);
  function chartRenderer(CategoryMappingFactory) {
    return {
      restrict: 'E',
      scope: {
        chartData: '<',
        chartType: '@',
        onSegmentClick: '&'
      },
      template: '<canvas id="{{chartId}}" width="400" height="200"></canvas>',
      link: function(scope, element, attrs) {
        scope.chartId = 'chart-' + Math.random().toString(36).substr(2, 9);
        var chart = null;
        var canvas = null;
        scope.$watch('chartData', function(newData) {
          if (newData && newData.length > 0) {
            renderChart(newData);
          }
        });
        scope.$on('analyticsDataUpdated', function(event, data) {
          if (scope.chartType === 'category' && data.categoryData) {
            renderChart(data.categoryData);
          } else if (scope.chartType === 'trend' && data.trendData) {
            renderChart(data.trendData);
          }
        });
        function renderChart(data) {
          if (chart) {
            chart.destroy();
          }
          setTimeout(function() {
            canvas = document.getElementById(scope.chartId);
            if (!canvas) return;
            var ctx = canvas.getContext('2d');
            if (scope.chartType === 'category') {
              var labels = data.map(function(d) { return d.category; });
              var amounts = data.map(function(d) { return d.totalAmount; });
              var colors = data.map(function(d) {
                var meta = CategoryMappingFactory.getCategoryMetadata(d.category);
                return meta.color;
              });
              chart = new Chart(ctx, {
                type: 'pie',
                data: {
                  labels: labels,
                  datasets: [{
                    data: amounts,
                    backgroundColor: colors
                  }]
                },
                options: {
                  responsive: true,
                  maintainAspectRatio: false,
                  onClick: function(evt, item) {
                    if (item.length > 0) {
                      var index = item[0]._index;
                      var category = labels[index];
                      scope.$apply(function() {
                        scope.onSegmentClick({ category: category });
                      });
                    }
                  }
                }
              });
            } else if (scope.chartType === 'trend') {
              var labels = data.map(function(d) { return d.month; });
              var amounts = data.map(function(d) { return d.totalSpend; });
              chart = new Chart(ctx, {
                type: 'line',
                data: {
                  labels: labels,
                  datasets: [{
                    label: 'Monthly Spend',
                    data: amounts,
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
              });
            }
          }, 100);
        }
        angular.element(window).on('resize', function() {
          if (chart) {
            chart.resize();
          }
        });
        scope.$on('$destroy', function() {
          if (chart) {
            chart.destroy();
          }
          angular.element(window).off('resize');
        });
      }
    };
  }
})();