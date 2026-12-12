(function() {
  'use strict';
  angular.module('creditCardApp').directive('cardSelector', function() {
    return {
      restrict: 'E',
      scope: {
        cards: '=',
        selected: '=',
        onSelect: '&'
      },
      template: '<select class="form-control" ng-model="selected" ng-options="card as card.cardNumber for card in cards" ng-change="onSelect({card: selected})"></select>'
    };
  });
})();