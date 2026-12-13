(function() {
  'use strict';
  angular.module('creditCardApp')
    .directive('cardItem', [function() {
      return {
        restrict: 'E',
        scope: {
          card: '=',
          selected: '=',
          onSelect: '&'
        },
        template: '<div class="card-tile" ng-class="{\"selected-card\": selected}" ng-click="onSelect()">' +
                  '  <div class="row">' +
                  '    <div class="col-xs-8">' +
                  '      <h4>{{ card.cardType }}</h4>' +
                  '      <div class="card-number">{{ card.cardNumber }}</div>' +
                  '      <span class="card-status" ng-class="{\"active\": card.status === \"Active\"}">{{ card.status }}</span>' +
                  '    </div>' +
                  '    <div class="col-xs-4 text-right">' +
                  '      <div><strong>Limit:</strong> ${{ card.creditLimit | number:0 }}</div>' +
                  '      <div><strong>Balance:</strong> ${{ card.currentBalance | number:0 }}</div>' +
                  '      <div><strong>Available:</strong> ${{ card.availableCredit | number:0 }}</div>' +
                  '    </div>' +
                  '  </div>' +
                  '  <div class="row" style="margin-top: 10px;">' +
                  '    <div class="col-xs-6">' +
                  '      <small>Monthly Spend: ${{ card.monthlySpend | number:0 }}</small>' +
                  '    </div>' +
                  '    <div class="col-xs-6 text-right">' +
                  '      <small>Utilization: {{ card.utilizationRate }}%</small>' +
                  '    </div>' +
                  '  </div>' +
                  '</div>'
      };
    }]);
})();