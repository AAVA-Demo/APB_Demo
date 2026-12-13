(function() {
  'use strict';
  angular.module('app.cardManagement')
    .directive('cardSelector', ['CardService', function(CardService) {
      return {
        restrict: 'E',
        scope: {
          cards: '=',
          onSelect: '&'
        },
        template: '<div class="card-selector">' +
                  '  <div class="card-item" ng-repeat="card in cards" ng-click="selectCard(card)">' +
                  '    <div class="card-icon">' +
                  '      <span class="glyphicon glyphicon-credit-card"></span>' +
                  '    </div>' +
                  '    <div class="card-info">' +
                  '      <h4>{{ card.cardType }}</h4>' +
                  '      <p>{{ card.cardNumber }}</p>' +
                  '      <p class="text-muted">Exp: {{ card.expiryDate }}</p>' +
                  '    </div>' +
                  '    <div class="card-amount">' +
                  '      <h3>{{ formatCurrency(card.availableCredit) }}</h3>' +
                  '      <p class="text-muted">Available</p>' +
                  '    </div>' +
                  '  </div>' +
                  '</div>',
        link: function(scope, element, attrs) {
          scope.selectCard = function(card) {
            CardService.setSelectedCard(card.cardId);
            if (scope.onSelect) {
              scope.onSelect({ cardId: card.cardId });
            }
          };
          
          scope.formatCurrency = function(value) {
            return '$' + (value || 0).toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,');
          };
        }
      };
    }]);
})();