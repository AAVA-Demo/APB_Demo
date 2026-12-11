(function() {
'use strict';
angular.module('creditCardDashboardApp').service('CardDataService', ['$http', '$q', '$cacheFactory', 'AuthService', function($http, $q, $cacheFactory, AuthService) {
const self = this;
const cache = $cacheFactory('cardDataCache');
self.getCardDetails = function(cardId) {
const deferred = $q.defer();
const cached = cache.get(cardId);
if (cached) {
deferred.resolve(cached);
return deferred.promise;
}
const mockCards = {
'CC001': {cardId: 'CC001', cardNumber: '**** **** **** 1234', cardType: 'Visa', cardHolderName: 'John Doe', creditLimit: 50000, currentBalance: 15000, availableCredit: 35000, outstandingAmount: 15000, expiryDate: '12/25', lastUpdated: new Date()},
'CC002': {cardId: 'CC002', cardNumber: '**** **** **** 5678', cardType: 'MasterCard', cardHolderName: 'John Doe', creditLimit: 100000, currentBalance: 45000, availableCredit: 55000, outstandingAmount: 45000, expiryDate: '06/26', lastUpdated: new Date()},
'CC003': {cardId: 'CC003', cardNumber: '**** **** **** 9012', cardType: 'Amex', cardHolderName: 'John Doe', creditLimit: 75000, currentBalance: 20000, availableCredit: 55000, outstandingAmount: 20000, expiryDate: '09/27', lastUpdated: new Date()}
};
const card = mockCards[cardId];
if (card) {
cache.put(cardId, card);
deferred.resolve(card);
} else {
deferred.reject('Card not found');
}
return deferred.promise;
};
}]);
})();