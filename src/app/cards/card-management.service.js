(function() {
  'use strict';
  angular.module('creditCardApp.cards')
    .service('CardManagementService', ['ApiService', '$q', function(ApiService, $q) {
      this.getAllCards = function() {
        var deferred = $q.defer();
        ApiService.fetchAllCreditCards()
          .then(function(response) {
            deferred.resolve(response.data);
          })
          .catch(function(error) {
            deferred.reject(error);
          });
        return deferred.promise;
      };
      this.getCardDetails = function(cardId) {
        var deferred = $q.defer();
        ApiService.fetchCardDetails(cardId)
          .then(function(response) {
            deferred.resolve(response.data);
          })
          .catch(function(error) {
            deferred.reject(error);
          });
        return deferred.promise;
      };
    }]);
})();