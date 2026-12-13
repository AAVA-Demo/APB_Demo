(function() {
  'use strict';
  angular.module('spendingAnalytics').directive('spendChart', function() {
    return {
      restrict: 'E',
      scope: {
        chartData: '=',
        chartType: '@'
      },
      template: '<canvas id="{{chartId}}"></canvas>',
      link: function(scope, element, attrs) {
        scope.chartId = 'chart-' + Math.random().toString(36).substr(2, 9);
        scope.$watch('chartData', function(newData) {
          if (newData && scope.chartType) {
            const canvas = element.find('canvas')[0];
            const ctx = canvas.getContext('2d');
            if (scope.chartType === 'category') {
              new Chart(ctx, {
                type: 'pie',
                data: {
                  labels: newData.categorySpend.map(function(c) { return c.category; }),
                  datasets: [{
                    data: newData.categorySpend.map(function(c) { return c.totalAmount; }),
                    backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0']
                  }]
                },
                options: { responsive: true, maintainAspectRatio: false }
              });
            } else if (scope.chartType === 'monthly') {
              new Chart(ctx, {
                type: 'line',
                data: {
                  labels: newData.monthlyTrend.map(function(m) { return m.month; }),
                  datasets: [{
                    label: 'Monthly Spend',
                    data: newData.monthlyTrend.map(function(m) { return m.totalSpend; }),
                    borderColor: '#36A2EB',
                    fill: false
                  }]
                },
                options: { responsive: true, maintainAspectRatio: false }
              });
            }
          }
        });
      }
    };
  });
})();