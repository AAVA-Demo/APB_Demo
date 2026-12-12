(function() {
  'use strict';
  angular.module('creditCardApp.dashboard')
    .directive('creditCardList', [function() {
      return {
        restrict: 'E',
        scope: {
          cards: '='
        },
        template: '<div class="row">' +
                  '  <div class="col-md-4" ng-repeat="card in cards">' +
                  '    <div class="credit-card-tile">' +
                  '      <h4>{{card.cardName}}</h4>' +
                  '      <div class="card-number">{{card.cardNumber}}</div>' +
                  '      <div class="card-details">' +
                  '        <p><strong>Type:</strong> {{card.cardType}}</p>' +
                  '        <p><strong>Credit Limit:</strong> ${{card.totalLimit | number:0}}</p>' +
                  '        <p><strong>Available:</strong> ${{card.availableCredit | number:0}}</p>' +
                  '        <p><strong>Outstanding:</strong> ${{card.outstandingAmount | number:0}}</p>' +
                  '        <p><strong>Monthly Spend:</strong> ${{card.monthlySpend | number:0}}</p>' +
                  '        <p><strong>Status:</strong> {{card.status}}</p>' +
                  '      </div>' +
                  '    </div>' +
                  '  </div>' +
                  '</div>'
      };
    }]);
})();