(function() {
  'use strict';
  angular.module('creditCardApp').service('externalCardInfoService', ['$http', '$q', function($http, $q) {
    var mockMetadata = {
      card1: { benefits: 'Cashback 2%', rewardsProgram: 'Chase Ultimate Rewards' },
      card2: { benefits: 'Travel Miles', rewardsProgram: 'Citi ThankYou Points' },
      card3: { benefits: 'Membership Rewards', rewardsProgram: 'Amex Membership Rewards' }
    };
    this.getCardMetadata = function(cardId) {
      var deferred = $q.defer();
      $http.get('/api/external/card-info?cardId=' + cardId)
        .then(function(response) {
          deferred.resolve(response.data);
        })
        .catch(function() {
          deferred.resolve(mockMetadata[cardId] || {});
        });
      return deferred.promise;
    };
  }]);
})();