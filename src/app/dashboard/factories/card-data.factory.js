(function() {
  'use strict';
  angular.module('dashboardModule').factory('CardDataFactory', ['$http', '$q', 'CardRepositoryFactory', function($http, $q, CardRepositoryFactory) {
    return {
      getCardData: function(userId, token) {
        return CardRepositoryFactory.fetchCards(userId);
      }
    };
  }]);
})();