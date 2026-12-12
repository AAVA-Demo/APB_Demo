(function() {
  'use strict';
  angular.module('creditCardApp.cardManagement')
    .directive('cardTile', cardTile);
  function cardTile() {
    return {
      restrict: 'E',
      scope: {
        card: '='
      },
      template: '<div class="panel panel-default"><div class="panel-heading"><h4>{{card.cardType}} - {{card.cardNumber}}</h4></div><div class="panel-body"><p><strong>Holder:</strong> {{card.cardHolderName}}</p><p><strong>Balance:</strong> {{card.balance | currency}}</p><p><strong>Credit Limit:</strong> {{card.creditLimit | currency}}</p><p><strong>Available:</strong> {{card.availableCredit | currency}}</p><p><strong>Status:</strong> <span ng-class="{\'text-success\': card.status === \'active\', \'text-danger\': card.status === \'blocked\', \'text-muted\': card.status === \'inactive\'}">{{card.status | cardStatus}}</span></p><p><strong>Expires:</strong> {{card.expiryDate}}</p></div><div class="panel-footer"><a href="#!/cards/{{card.cardId}}" class="btn btn-primary btn-sm">View Details</a></div></div>'
    };
  }
})();