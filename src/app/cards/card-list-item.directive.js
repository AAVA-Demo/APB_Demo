(function() {
  'use strict';
  angular.module('app.cards').directive('cardListItem', function() {
    return {
      restrict: 'E',
      scope: {
        card: '=',
        onSelect: '&'
      },
      template: '<div class="card-item" ng-click="onSelect()"><div class="row"><div class="col-xs-8"><p class="card-number">{{ card.cardNumber }}</p><p><strong>{{ card.cardHolderName }}</strong></p><p class="text-muted">{{ card.cardType }} - {{ card.issuerBank }}</p></div><div class="col-xs-4 text-right"><span class="label" ng-class="{\'label-success\': card.status === \'Active\', \'label-danger\': card.status !== \'Active\'}">{{ card.status }}</span><p style="margin-top: 10px;"><strong>{{ card.availableCredit | currency }}</strong><br><small class="text-muted">Available</small></p></div></div></div>'
    };
  });
})();