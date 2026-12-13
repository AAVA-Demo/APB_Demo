(function() {
  'use strict';
  angular.module('creditCardApp')
    .directive('cardList', [function() {
      return {
        restrict: 'E',
        scope: {
          cards: '=',
          onSelect: '&',
          compareMode: '=',
          onToggleCompare: '&',
          selectedForCompare: '='
        },
        template: '<div class="row">' +
                  '  <div class="col-md-4" ng-repeat="card in cards track by card.cardId">' +
                  '    <div class="panel panel-default card-panel" ng-class="{\"panel-primary\": isSelected(card)}">' +
                  '      <div class="panel-heading">' +
                  '        <h4>{{card.cardType}} - {{card.bankName}}</h4>' +
                  '        <input type="checkbox" ng-if="compareMode" ng-checked="isSelected(card)" ng-click="toggleCompare(card)">' +
                  '      </div>' +
                  '      <div class="panel-body">' +
                  '        <p><strong>Card Number:</strong> {{card.cardNumber}}</p>' +
                  '        <p><strong>Credit Limit:</strong> ${{card.creditLimit | number:2}}</p>' +
                  '        <p><strong>Available Credit:</strong> ${{card.availableCredit | number:2}}</p>' +
                  '        <p><strong>Outstanding Balance:</strong> ${{card.outstandingBalance | number:2}}</p>' +
                  '        <p><strong>Monthly Spend:</strong> ${{card.monthlySpend | number:2}}</p>' +
                  '        <p><strong>Status:</strong> <span class="label label-{{card.status === \"Active\" ? \"success\" : \"danger\"}}">{{card.status}}</span></p>' +
                  '        <button class="btn btn-info btn-block" ng-click="selectCard(card)" ng-if="!compareMode">View Details</button>' +
                  '      </div>' +
                  '    </div>' +
                  '  </div>' +
                  '</div>',
        link: function(scope) {
          scope.selectCard = function(card) {
            scope.onSelect({ card: card });
            window.location.href = '#!/cards/' + card.cardId;
          };
          scope.toggleCompare = function(card) {
            scope.onToggleCompare({ card: card });
          };
          scope.isSelected = function(card) {
            return scope.selectedForCompare.indexOf(card) > -1;
          };
        }
      };
    }]);
})();