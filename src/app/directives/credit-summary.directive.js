(function() {
  'use strict';
  angular.module('creditCardApp')
    .directive('creditSummary', ['$filter', function($filter) {
      return {
        restrict: 'E',
        scope: {
          kpiData: '='
        },
        template: '<div class="credit-summary">' +
                  '  <h2>Credit Card Portfolio Summary</h2>' +
                  '  <div class="row">' +
                  '    <div class="col-xs-6 col-sm-3">' +
                  '      <h4>{{kpiData.cardCount}}</h4>' +
                  '      <p>Total Cards</p>' +
                  '    </div>' +
                  '    <div class="col-xs-6 col-sm-3">' +
                  '      <h4>{{kpiData.totalCreditLimit | currency}}</h4>' +
                  '      <p>Total Limit</p>' +
                  '    </div>' +
                  '    <div class="col-xs-6 col-sm-3">' +
                  '      <h4>{{kpiData.totalAvailableCredit | currency}}</h4>' +
                  '      <p>Available Credit</p>' +
                  '    </div>' +
                  '    <div class="col-xs-6 col-sm-3">' +
                  '      <h4>{{utilizationRate}}%</h4>' +
                  '      <p>Utilization Rate</p>' +
                  '    </div>' +
                  '  </div>' +
                  '  <p style="margin-top: 15px; opacity: 0.8;"><small>Last updated: {{kpiData.lastUpdated | date:"short"}}</small></p>' +
                  '</div>',
        link: function(scope) {
          scope.$watch('kpiData', function(newData) {
            if (newData && newData.totalCreditLimit > 0) {
              const utilization = ((newData.totalOutstanding / newData.totalCreditLimit) * 100).toFixed(2);
              scope.utilizationRate = utilization;
            } else {
              scope.utilizationRate = 0;
            }
          }, true);
        }
      };
    }]);
})();