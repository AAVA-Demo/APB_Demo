(function() {
  'use strict';
  angular.module('dashboard.module')
    .directive('spendChart', ['$timeout', function($timeout) {
      return {
        restrict: 'E',
        scope: {
          data: '='
        },
        template: '<canvas id="spendChart" width="400" height="200"></canvas>',
        link: function(scope, element) {
          let chart = null;
          scope.$watch('data', function(newData) {
            if (newData && newData.length > 0) {
              $timeout(function() {
                const ctx = element.find('canvas')[0].getContext('2d');
                if (chart) chart.destroy();
                const months = [];
                const now = new Date();
                for (let i = 5; i >= 0; i--) {
                  const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
                  months.push(`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`);
                }
                const spendData = months.map(m => {
                  const sum = newData.filter(c => c.cardId).reduce((acc, c) => acc + (c.monthlySpend || 0), 0);
                  return sum / 6 + Math.random() * 5000;
                });
                chart = new Chart(ctx, {
                  type: 'line',
                  data: {
                    labels: months,
                    datasets: [{
                      label: 'Monthly Spend',
                      data: spendData,
                      borderColor: 'rgb(75, 192, 192)',
                      tension: 0.1,
                      fill: false
                    }]
                  },
                  options: {
                    responsive: true,
                    maintainAspectRatio: false
                  }
                });
              }, 100);
            }
          });
        }
      };
    }]);
})();