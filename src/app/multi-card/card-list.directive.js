(function() {
  'use strict';
  angular.module('creditCard.multiCard')
    .directive('cardList', [function() {
      return {
        restrict: 'E',
        scope: {
          card: '=',
          onSelect: '&'
        },
        template: '<div class="card-tile" ng-click="onSelect({card: card})" style="cursor: pointer;">' +
                  '  <div class="card-number">{{card.cardNumber}}</div>' +
                  '  <div><small>{{card.cardType}} - {{card.issuerName}}</small></div>' +
                  '  <div style="margin-top: 10px;">' +
                  '    <strong>Credit Limit:</strong> ${{card.creditLimit | number:2}}<br>' +
                  '    <strong>Available:</strong> ${{card.availableCredit | number:2}}<br>' +
                  '    <strong>Outstanding:</strong> ${{card.outstandingBalance | number:2}}<br>' +
                  '    <strong>Monthly Spend:</strong> ${{card.monthlySpend | number:2}}' +
                  '  </div>' +
                  '  <div class="utilization-bar">' +
                  '    <div class="utilization-fill" ng-style="{width: card.utilizationPercent + \'%\'}"></div>' +
                  '  </div>' +
                  '  <div style="margin-top: 5px;"><small>Utilization: {{card.utilizationPercent}}%</small></div>' +
                  '</div>'
      };
    }]);
})();