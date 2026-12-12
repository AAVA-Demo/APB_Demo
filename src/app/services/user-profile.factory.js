(function() {
  'use strict';
  angular.module('creditCardApp').factory('UserProfileFactory', ['$http', '$q', '$cacheFactory', function($http, $q, $cacheFactory) {
    var factory = {};
    var cache = $cacheFactory('userProfileCache');
    var mockProfile = {
      userId: 'U001',
      cards: [
        {cardId: 'C001', cardNumber: '**** **** **** 1234', cardType: 'Visa Platinum', bankName: 'HDFC Bank'},
        {cardId: 'C002', cardNumber: '**** **** **** 5678', cardType: 'MasterCard Gold', bankName: 'ICICI Bank'},
        {cardId: 'C003', cardNumber: '**** **** **** 9012', cardType: 'Visa Signature', bankName: 'SBI'}
      ],
      selectedCardId: 'C001'
    };
    factory.getUserCards = function() {
      var deferred = $q.defer();
      var cached = cache.get('userCards');
      if (cached) {
        deferred.resolve(cached);
      } else {
        setTimeout(function() {
          try {
            cache.put('userCards', mockProfile);
            deferred.resolve(mockProfile);
          } catch (error) {
            deferred.reject(error);
          }
        }, 100);
      }
      return deferred.promise;
    };
    return factory;
  }]);
})();