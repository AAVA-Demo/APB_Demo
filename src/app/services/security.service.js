(function() {
  'use strict';
  angular.module('creditCardApp').service('SecurityService', ['$filter', function($filter) {
    var self = this;
    self.maskSensitiveData = function(cards) {
      return cards.map(function(card) {
        var masked = angular.copy(card);
        if (masked.cardNumber) {
          masked.cardNumber = $filter('cardMask')(masked.cardNumber);
        }
        return masked;
      });
    };
  }]);
})();