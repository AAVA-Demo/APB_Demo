(function() {
  'use strict';
  angular.module('creditCardApp')
    .directive('creditCardDisplay', [function() {
      return {
        restrict: 'A',
        scope: {
          cardData: '='
        },
        template: '<div class="card-display-mini">' +
                  '<div class="card-type"><strong>{{cardData.cardType}}</strong></div>' +
                  '<div class="card-number">{{cardData.cardNumber}}</div>' +
                  '<div class="card-status">' +
                  '<span class="label label-{{cardData.status === \'active\' ? \'success\' : \'default\'}}">{{cardData.status}}</span>' +
                  '</div>' +
                  '</div>'
      };
    }]);
})();