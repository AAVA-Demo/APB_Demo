(function() {
  'use strict';
  angular.module('creditCard.cardManagement').factory('CardRepositoryFactory', ['$q', '$timeout', 'API_CONFIG', 'MockDataService', function($q, $timeout, API_CONFIG, MockDataService) {
    var factory = {};
    factory.fetchCards = function(userId) {
      var deferred = $q.defer();
      if (API_CONFIG.mockMode) {
        $timeout(function() {
          var cards = MockDataService.getCreditCards(userId);
          deferred.resolve(cards);
        }, 500);
      } else {
        deferred.reject('Real API not implemented');
      }
      return deferred.promise;
    };
    return factory;
  }]);
})();