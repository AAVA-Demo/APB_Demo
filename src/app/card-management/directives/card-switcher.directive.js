(function() {
  'use strict';
  angular.module('creditCardApp.cardManagement')
    .directive('cardSwitcher', ['CardManagementService', function(CardManagementService) {
      return {
        restrict: 'E',
        scope: {
          card: '=',
          onSelect: '&'
        },
        template: '<div class="card-item" ng-class="{selected: card.isSelected}" ng-click="selectCard()">' +
                  '<div class="row">' +
                  '<div class="col-xs-8">' +
                  '<h4 style="margin-top:0;">{{card.cardType}} - {{card.issuer}}</h4>' +
                  '<p style="margin:0;"><strong>{{card.getMaskedNumber()}}</strong></p>' +
                  '<p style="margin:0; font-size:12px; color:#7f8c8d;">Expires: {{card.expiryDate}}</p>' +
                  '</div>' +
                  '<div class="col-xs-4 text-right">' +
                  '<p style="margin:0; font-size:12px;">Available</p>' +
                  '<p style="margin:0; font-size:18px; font-weight:bold; color:#27ae60;">${{card.availableCredit | number:2}}</p>' +
                  '</div>' +
                  '</div>' +
                  '</div>',
        link: function(scope) {
          scope.selectCard = function() {
            CardManagementService.setSelectedCard(scope.card.cardId);
            if (scope.onSelect) {
              scope.onSelect({cardId: scope.card.cardId});
            }
          };
        }
      };
    }]);
})();