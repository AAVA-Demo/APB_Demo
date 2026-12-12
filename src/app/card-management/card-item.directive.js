(function() {
  'use strict';
  angular.module('cardManagement')
    .directive('cardItem', ['cardMaskFilter', function(cardMaskFilter) {
      return {
        restrict: 'E',
        scope: {
          card: '=',
          onSelect: '&'
        },
        template: '<div class="panel panel-default card-item" ng-click="selectCard()" style="cursor: pointer;">' +
                  '  <div class="panel-body">' +
                  '    <h4>{{card.cardName || card.cardType}}</h4>' +
                  '    <p><strong>{{card.cardNumber | cardMask}}</strong></p>' +
                  '    <p>Status: <span class="label" ng-class="{\"label-success\": card.status === \"Active\", \"label-danger\": card.status !== \"Active\"}">{{card.status}}</span></p>' +
                  '    <p>Credit Limit: ₹{{card.creditLimit | number:2}}</p>' +
                  '    <p>Available: ₹{{card.availableCredit | number:2}}</p>' +
                  '    <p>Outstanding: ₹{{card.outstandingBalance | number:2}}</p>' +
                  '  </div>' +
                  '</div>',
        link: function(scope, element, attrs) {
          scope.selectCard = function() {
            scope.onSelect({card: scope.card});
          };
        }
      };
    }]);
})();