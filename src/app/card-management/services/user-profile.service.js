(function() {
  'use strict';
  angular.module('creditCard.management')
    .service('UserProfileService', ['$http', '$q', 'API_CONFIG', 'CreditCardDataService', function($http, $q, API_CONFIG, CreditCardDataService) {
      var self = this;
      self.getUserCards = function(userId) {
        return CreditCardDataService.getAllCards(userId);
      };
    }]);
})();