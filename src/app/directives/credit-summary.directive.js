(function() {
  'use strict';
  angular.module('creditCardApp')
    .directive('creditSummary', [function() {
      return {
        restrict: 'E',
        scope: {
          kpis: '='
        },
        template: '<div class="panel panel-default">' +
                  '  <div class="panel-heading">' +
                  '    <h3 class="panel-title">Credit Summary</h3>' +
                  '  </div>' +
                  '  <div class="panel-body">' +
                  '    <div class="row">' +
                  '      <div class="col-md-6">' +
                  '        <p><strong>Total Credit Limit:</strong> ${{kpis.totalCreditLimit | number:2}}</p>' +
                  '        <p><strong>Available Credit:</strong> ${{kpis.availableCredit | number:2}}</p>' +
                  '      </div>' +
                  '      <div class="col-md-6">' +
                  '        <p><strong>Outstanding Amount:</strong> ${{kpis.outstandingAmount | number:2}}</p>' +
                  '        <p><strong>Credit Utilization:</strong> {{((kpis.totalCreditLimit - kpis.availableCredit) / kpis.totalCreditLimit * 100) | number:2}}%</p>' +
                  '      </div>' +
                  '    </div>' +
                  '  </div>' +
                  '</div>'
      };
    }]);
})();