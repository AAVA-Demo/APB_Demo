(function() {
  'use strict';
  angular.module('creditCardApp')
    .directive('creditSummary', [function() {
      return {
        restrict: 'E',
        scope: {
          kpiData: '='
        },
        template: '<div class="credit-summary panel panel-info">' +
                  '  <div class="panel-heading"><h4>Credit Summary</h4></div>' +
                  '  <div class="panel-body">' +
                  '    <div class="row">' +
                  '      <div class="col-xs-6"><strong>Total Limit:</strong></div>' +
                  '      <div class="col-xs-6 text-right">{{ kpiData.totalCreditLimit | currency:"₹" }}</div>' +
                  '    </div>' +
                  '    <div class="row">' +
                  '      <div class="col-xs-6"><strong>Available:</strong></div>' +
                  '      <div class="col-xs-6 text-right">{{ kpiData.availableCredit | currency:"₹" }}</div>' +
                  '    </div>' +
                  '    <div class="row">' +
                  '      <div class="col-xs-6"><strong>Outstanding:</strong></div>' +
                  '      <div class="col-xs-6 text-right">{{ kpiData.outstandingAmount | currency:"₹" }}</div>' +
                  '    </div>' +
                  '  </div>' +
                  '</div>'
      };
    }]);
})();