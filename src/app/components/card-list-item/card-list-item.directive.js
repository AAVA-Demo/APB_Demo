(function() {
  'use strict';
  angular.module('creditCardApp')
    .directive('cardListItem', cardListItem);
  function cardListItem() {
    return {
      restrict: 'E',
      scope: {
        card: '=',
        onSelect: '&',
        isSelected: '='
      },
      template: '<div class="card-item" ng-class="{selected: isSelected}" ng-click="onSelect()"><div class="row"><div class="col-xs-2"><i class="fa fa-credit-card card-type-icon"></i></div><div class="col-xs-10"><div class="card-number">{{card.cardType}} {{card.cardNumber}}</div><p><strong>Limit:</strong> {{card.creditLimit | currency:"₹"}} | <strong>Balance:</strong> {{card.currentBalance | currency:"₹"}}</p><p><strong>Available:</strong> {{card.availableCredit | currency:"₹"}} | <strong>Utilization:</strong> {{card.utilizationPercentage}}%</p></div></div></div>'
    };
  }
})();