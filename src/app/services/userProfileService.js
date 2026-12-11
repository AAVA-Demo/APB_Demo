(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('userProfileService', ['$http', '$q', 'API_CONFIG', 'authService', 'cardInfoService', function($http, $q, API_CONFIG, authService, cardInfoService) {
      var service = {
        getUserCards: getUserCards
      };
      return service;
      function getUserCards() {
        return cardInfoService.getAllCards();
      }
    }]);
})();