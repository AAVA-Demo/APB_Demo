(function() {
  'use strict';
  angular.module('creditCard.analytics').directive('categoryChart', categoryChart);
  categoryChart.$inject = ['$timeout'];
  function categoryChart($timeout) {
    return {
      restrict: 'E',
      scope: {
        data: '<'
      },
      template: '<canvas id="categoryChart" width="400" height="400"></canvas>',
      link: function(scope, element, attrs) {
        let chart = null;
        scope.$watch('data', function(newData) {
          if (newData && newData.length > 0) {
            $timeout(function() {
              renderChart(newData);
            }, 100);
          }
        });
        function renderChart(data) {
          const canvas = element.find('canvas')[0];
          if (!canvas) return;
          const ctx = canvas.getContext('2d');
          if (chart) {
            chart.destroy();
          }
          const labels = data.map(function(d) { return d.category; });
          const amounts = data.map(function(d) { return d.totalAmount; });
          const colors = ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0'];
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
              legend: {
                position: 'bottom'
              }
            }
          });
        }
      }
    };
  }
})();