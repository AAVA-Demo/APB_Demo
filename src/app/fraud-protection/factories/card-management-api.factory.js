(function() {
  'use strict';
  angular.module('fraudAlertApp').factory('CardManagementAPI', ['$http', 'ConfigService', function($http, ConfigService) {
    var baseUrl = '/api/cards';
    return {
      blockCard: function(cardId) {
        return $http.post(baseUrl + '/' + cardId + '/block', {cardId: cardId, timestamp: new Date()}).then(function(response) {
          return response.data;
        });
      },
      initiateReplacement: function(cardId) {
        return $http.post(baseUrl + '/' + cardId + '/replacement', {cardId: cardId, timestamp: new Date()}).then(function(response) {
          return response.data;
        });
      },
      getCardStatus: function(cardId) {
        return $http.get(baseUrl + '/' + cardId + '/status').then(function(response) {
          return response.data;
        });
      }
    };
  }]);
})();