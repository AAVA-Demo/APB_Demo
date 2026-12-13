(function() {
  'use strict';
  angular.module('creditCard.dashboard')
    .directive('creditcardSummary', creditcardSummary);
  function creditcardSummary() {
    return {
      restrict: 'E',
      scope: {
        cardCount: '=',
        totalLimit: '='
      },
      template: '<div class="panel panel-info">' +
                '  <div class="panel-heading"><h4>Credit Card Summary</h4></div>' +
                '  <div class="panel-body">' +
                '    <p><strong>Total Cards:</strong> {{ cardCount }}</p>' +
                '    <p><strong>Combined Credit Limit:</strong> {{ totalLimit | currency }}</p>' +
                '  </div>' +
                '</div>'
    };
  }
})();