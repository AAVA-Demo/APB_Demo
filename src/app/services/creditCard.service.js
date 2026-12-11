(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('CreditCardService', ['ApiFactory', '$q', function(ApiFactory, $q) {
      this.getAllCards = function() {
        const deferred = $q.defer();
        ApiFactory.get('/cards').then(function(response) {
          deferred.resolve(response.data);
        }, function(error) {
          deferred.reject(error);
        });
        return deferred.promise;
      };
      this.getCardById = function(cardId) {
        const deferred = $q.defer();
        ApiFactory.get('/cards/' + cardId).then(function(response) {
          deferred.resolve(response.data);
        }, function(error) {
          deferred.reject(error);
        });
        return deferred.promise;
      };
    }]);
})();