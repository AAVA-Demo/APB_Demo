(function() {
  'use strict';
  angular.module('creditCardApp').service('userProfileService', ['creditCardFactory', 'dataMaskingService', '$q', function(creditCardFactory, dataMaskingService, $q) {
    this.getUserCards = function(userId) {
      const deferred = $q.defer();
      creditCardFactory.fetchUserCards(userId).then(function(cards) {
        const maskedCards = dataMaskingService.maskCardNumbers(cards);
        deferred.resolve(maskedCards);
      }).catch(function(error) {
        deferred.reject(error);
      });
      return deferred.promise;
    };
  }]);
})();