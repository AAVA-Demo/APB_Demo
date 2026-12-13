(function() {
  'use strict';
  angular.module('app.cardManagement')
    .directive('cardItem', ['$filter', function($filter) {
      return {
        restrict: 'E',
        scope: {
          card: '=',
          onSelect: '&'
        },
        template: '<div class="card-item" ng-click="selectCard()">' +
                  '  <div class="row">' +
                  '    <div class="col-xs-8">' +
                  '      <h4>{{ card.cardType }} - {{ card.issuingBank }}</h4>' +
                  '      <p class="card-number">{{ card.cardNumber }}</p>' +
                  '      <p><strong>{{ card.cardholderName }}</strong></p>' +
                  '    </div>' +
                  '    <div class="col-xs-4 text-right">' +
                  '      <span class="card-status" ng-class="{\"status-active\": card.status === \"Active\"}">{{ card.status }}</span>' +
                  '      <p style="margin-top: 10px;"><small>Expires: {{ card.expiryDate }}</small></p>' +
                  '    </div>' +
                  '  </div>' +
                  '  <hr>' +
                  '  <div class="row">' +
                  '    <div class="col-xs-6">' +
                  '      <small>Credit Limit</small><br>' +
                  '      <strong>{{ card.creditLimit | currency:"₹" }}</strong>' +
                  '    </div>' +
                  '    <div class="col-xs-6 text-right">' +
                  '      <small>Available</small><br>' +
                  '      <strong>{{ card.availableCredit | currency:"₹" }}</strong>' +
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
})();