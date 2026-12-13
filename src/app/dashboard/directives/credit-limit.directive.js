(function() {
  'use strict';
  angular.module('dashboardModule')
    .directive('creditLimit', [function() {
      return {
        restrict: 'E',
        scope: {
          total: '<',
          available: '<'
        },
        template: '<div class="kpi-card">' +
                  '<h3><span class="glyphicon glyphicon-piggy-bank"></span> Credit Utilization</h3>' +
                  '<div class="value">{{utilization | number:1}}%</div>' +
                  '<div style="margin-top: 10px; font-size: 14px;">' +
                  '<div>Total Limit: {{total | currency:"₹":0}}</div>' +
                  '<div>Available: {{available | currency:"₹":0}}</div>' +
                  '</div>' +
                  '<div class="progress" style="margin-top: 10px;">' +
                  '<div class="progress-bar" ng-class="{' +
                  '\'progress-bar-success\': utilization < 30,' +
                  '\'progress-bar-warning\': utilization >= 30 && utilization < 70,' +
                  '\'progress-bar-danger\': utilization >= 70' +
                  '}" role="progressbar" style="width: {{utilization}}%"></div>' +
                  '</div>' +
                  '</div>',
        link: function(scope, element, attrs) {
          scope.$watchGroup(['total', 'available'], function(newVals) {
            var total = newVals[0];
            var available = newVals[1];
            if (total && total > 0) {
              var used = total - available;
              scope.utilization = (used / total) * 100;
            } else {
              scope.utilization = 0;
            }
          });
        }
      };
    }]);
})();