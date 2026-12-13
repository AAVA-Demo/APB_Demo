(function() {
  'use strict';
  angular.module('creditCard.analytics').directive('spendingChart', ['$timeout', function($timeout) {
    return {
      restrict: 'E',
      scope: {
        data: '=',
        type: '@'
      },
      template: '<canvas id="{{chartId}}"></canvas>',
      link: function(scope, element, attrs) {
        scope.chartId = 'chart-' + Math.random().toString(36).substr(2, 9);
        var chart = null;
        scope.$watch('data', function(newData) {
          if (newData && newData.length > 0) {
            $timeout(function() {
              var canvas = document.getElementById(scope.chartId);
              if (!canvas) return;
              var ctx = canvas.getContext('2d');
              if (chart) chart.destroy();
              if (scope.type === 'category') {
                chart = new Chart(ctx, {
                  type: 'pie',
                  data: {
                    labels: newData.map(function(d) { return d.category; }),
                    datasets: [{
                      data: newData.map(function(d) { return d.totalAmount; }),
                      backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0']
                    }]
                  },
                  options: {
                    responsive: true,
                    maintainAspectRatio: true,
                    legend: { position: 'bottom' }
                  }
                });
              } else if (scope.type === 'trend') {
                chart = new Chart(ctx, {
                  type: 'line',
                  data: {
                    labels: newData.map(function(d) { return d.month; }),
                    datasets: [{
                      label: 'Monthly Spend',
                      data: newData.map(function(d) { return d.totalSpend; }),
                      borderColor: '#337ab7',
                      backgroundColor: 'rgba(51, 122, 183, 0.2)',
                      fill: true
                    }]
                  },
                  options: {
                    responsive: true,
                    maintainAspectRatio: true,
                    scales: {
                      yAxes: [{ ticks: { beginAtZero: true } }]
                    }
                  }
                });
              }
            }, 100);
          }
        });
        scope.$on('$destroy', function() {
          if (chart) chart.destroy();
        });
      }
    };
  }]);
})();