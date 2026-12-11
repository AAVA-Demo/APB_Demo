angular.module('creditCardApp').factory('creditCardService', ['$http', '$q', '$cacheFactory', function($http, $q, $cacheFactory) {
  var cache = $cacheFactory('cardCache');
  var mockCards = [
    {cardId:'c1',cardNumber:'4532123456789012',cardHolderName:'John Doe',cardType:'Visa',creditLimit:10000,availableCredit:7500,outstandingAmount:2500,status:'Active',issuer:'Bank A',expiryDate:new Date('2026-12-31')},
    {cardId:'c2',cardNumber:'5412345678901234',cardHolderName:'John Doe',cardType:'Mastercard',creditLimit:15000,availableCredit:12000,outstandingAmount:3000,status:'Active',issuer:'Bank B',expiryDate:new Date('2027-06-30')},
    {cardId:'c3',cardNumber:'378282246310005',cardHolderName:'John Doe',cardType:'Amex',creditLimit:20000,availableCredit:18000,outstandingAmount:2000,status:'Active',issuer:'Bank C',expiryDate:new Date('2028-03-31')}
  ];
  var service = {
    getAllCards: function(userId) {
      var deferred = $q.defer();
      var cached = cache.get('cards_' + userId);
      if (cached) {
        deferred.resolve(cached);
        return deferred.promise;
      }
      $http.get('/api/cards?userId=' + userId).then(function(response) {
        cache.put('cards_' + userId, response.data);
        deferred.resolve(response.data);
      }, function(error) {
        cache.put('cards_' + userId, mockCards);
        deferred.resolve(mockCards);
      });
      return deferred.promise;
    },
    getCardsSummary: function(userId) {
      var deferred = $q.defer();
      $http.get('/api/cards/summary?userId=' + userId).then(function(response) {
        deferred.resolve(response.data);
      }, function(error) {
        var summary = {totalCreditLimit:0,availableCredit:0,outstandingAmount:0,cardCount:mockCards.length};
        mockCards.forEach(function(card) {
          summary.totalCreditLimit += card.creditLimit;
          summary.availableCredit += card.availableCredit;
          summary.outstandingAmount += card.outstandingAmount;
        });
        deferred.resolve(summary);
      });
      return deferred.promise;
    }
  };
  return service;
}]);