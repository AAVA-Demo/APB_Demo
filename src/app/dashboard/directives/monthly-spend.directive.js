(function() {
  'use strict';
  angular.module('dashboardModule')
    .directive('monthlySpend', [function() {
      return {
        restrict: 'E',
        scope: {
          spend: '<'
        },
        template: '<div class="kpi-card">' +
                  '<h3><span class="glyphicon glyphicon-shopping-cart"></span> Monthly Spend</h3>' +
                  '<div class="value">{{spend | currency:"₹":0}}</div>' +
                  '<div class="progress" style="margin-top: 10px;">' +
                  '<div class="progress-bar" role="progressbar" style="width: {{spendPercentage}}%">{{spendPercentage | number:0}}%</div>' +
                  '</div>' +
                  '</div>',
        link: function(scope, element, attrs) {
          scope.$watch('spend', function(newVal) {
            if (newVal) {
              scope.spendPercentage = Math.min((newVal / 50000) * 100, 100);
            }
          });
        }
      };
    }]);
})();