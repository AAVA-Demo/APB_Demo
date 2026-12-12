(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('UserProfileService', ['$q', 'CreditCardDataFactory', function($q, CreditCardDataFactory) {
      var self = this;
      self.getUserCards = function(userId) {
        return CreditCardDataFactory.getAllCards(userId);
      };
    }]);
})();