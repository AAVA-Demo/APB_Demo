(function() {
  'use strict';
  angular.module('creditCardApp.cards')
    .directive('cardDetailsWidget', [function() {
      return {
        restrict: 'E',
        scope: {
          card: '=',
          onSelect: '&'
        },
        template: '<div class="card-item" ng-click="onSelect({cardId: card.cardId})" ng-class="{selected: isSelected}"><div class="row"><div class="col-xs-8"><h4 style="margin-top:0;">{{card.cardType}} - {{card.bankName}}</h4><p class="text-muted">{{card.cardNumber}}</p></div><div class="col-xs-4 text-right"><span class="label label-success" ng-if="card.status === \'Active\'">{{card.status}}</span></div></div><div class="row"><div class="col-xs-6"><small class="text-muted">Credit Limit</small><br><strong>{{card.creditLimit | currency:"$":0}}</strong></div><div class="col-xs-6"><small class="text-muted">Available</small><br><strong>{{card.availableCredit | currency:"$":0}}</strong></div></div></div>',
        link: function(scope, element, attrs) {
          scope.isSelected = false;
        }
      };
    }]);
})();