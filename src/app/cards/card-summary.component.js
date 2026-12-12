(function() {
  'use strict';
  angular.module('app.cards')
    .component('cardSummary', {
      bindings: {
        card: '<',
        onSelect: '&'
      },
      template: '<div class="card-item" ng-click="$ctrl.onSelect({cardId: $ctrl.card.cardId})"><div class="row"><div class="col-xs-8"><h4 style="margin-top:0;">{{$ctrl.card.cardType}}</h4><p class="card-number">{{$ctrl.card.cardNumber}}</p><small class="text-muted">{{$ctrl.card.issuerName}}</small></div><div class="col-xs-4 text-right"><p><strong>Limit:</strong> ${{$ctrl.card.creditLimit.toLocaleString()}}</p><p><strong>Available:</strong> ${{$ctrl.card.availableCredit.toLocaleString()}}</p><p class="text-danger"><strong>Outstanding:</strong> ${{$ctrl.card.outstandingBalance.toLocaleString()}}</p></div></div></div>'
    });
})();