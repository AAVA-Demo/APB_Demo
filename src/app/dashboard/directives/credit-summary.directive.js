(function() {
  'use strict';
  angular.module('creditCardDashboard')
    .directive('creditSummary', [creditSummary]);
  function creditSummary() {
    return {
      restrict: 'E',
      scope: {
        kpiData: '='
      },
      template: '<div class="credit-summary panel panel-info">' +
                '  <div class="panel-heading"><h4>Credit Summary</h4></div>' +
                '  <div class="panel-body">' +
                '    <p><strong>Total Limit:</strong> ${{kpiData.totalCreditLimit | number:0}}</p>' +
                '    <p><strong>Available:</strong> ${{kpiData.totalAvailableCredit | number:0}}</p>' +
                '    <p><strong>Outstanding:</strong> ${{kpiData.totalOutstanding | number:0}}</p>' +
                '    <p><strong>Utilization:</strong> {{(kpiData.totalOutstanding / kpiData.totalCreditLimit * 100) | number:1}}%</p>' +
                '  </div>' +
                '</div>'
    };
  }
})();