angular.module('cardManagement')
  .directive('cardListItem', [function() {
    return {
      restrict: 'E',
      scope: {
        card: '=',
        onSelect: '&'
      },
      template: '<div class="card-item" ng-click="selectCard()">' +
                '  <div class="card-header">' +
                '    <h4>{{card.issuer}} {{card.cardType}}</h4>' +
                '    <span class="card-number">{{card.cardNumber}}</span>' +
                '  </div>' +
                '  <div class="card-body">' +
                '    <div class="row">' +
                '      <div class="col-xs-6">' +
                '        <label>Credit Limit</label>' +
                '        <p>{{card.creditLimit | currency}}</p>' +
                '      </div>' +
                '      <div class="col-xs-6">' +
                '        <label>Available Credit</label>' +
                '        <p>{{card.availableCredit | currency}}</p>' +
                '      </div>' +
                '    </div>' +
                '    <div class="row">' +
                '      <div class="col-xs-6">' +
                '        <label>Current Balance</label>' +
                '        <p>{{card.currentBalance | currency}}</p>' +
                '      </div>' +
                '      <div class="col-xs-6">' +
                '        <label>Expiry</label>' +
                '        <p>{{card.expiryDate}}</p>' +
                '      </div>' +
                '    </div>' +
                '  </div>' +
                '</div>',
      link: function(scope) {
        scope.selectCard = function() {
          scope.onSelect({ cardId: scope.card.cardId });
        };
      }
    };
  }]);