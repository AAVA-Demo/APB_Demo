(function() {
'use strict';
angular.module('creditCardApp').factory('CreditCardDataService', ['$http', '$q', function($http, $q) {
var API_BASE = '/api/cards';
var service = {
getCardSummaries: getCardSummaries,
getCardDetails: getCardDetails
};
return service;
function getCardSummaries(userId) {
var deferred = $q.defer();
$http.get(API_BASE + '/summaries', {params: {userId: userId}})
.then(function(response) {
deferred.resolve(response.data);
})
.catch(function(error) {
var mockCards = [
{cardId: 'card1', cardNumber: '**** **** **** 1234', balance: 2500, creditLimit: 10000, availableCredit: 7500, monthlySpend: 1200},
{cardId: 'card2', cardNumber: '**** **** **** 5678', balance: 5000, creditLimit: 20000, availableCredit: 15000, monthlySpend: 1800},
{cardId: 'card3', cardNumber: '**** **** **** 9012', balance: 1500, creditLimit: 15000, availableCredit: 13500, monthlySpend: 950}
];
deferred.resolve(mockCards);
});
return deferred.promise;
}
function getCardDetails(cardId) {
var deferred = $q.defer();
$http.get(API_BASE + '/' + cardId)
.then(function(response) {
deferred.resolve(response.data);
})
.catch(function(error) {
var mockCard = {
cardId: cardId,
cardNumber: '**** **** **** 1234',
cardHolderName: 'John Doe',
cardType: 'Visa',
creditLimit: 10000,
availableCredit: 7500,
outstandingAmount: 2500,
monthlySpend: 1200,
isActive: true,
expiryDate: '2026-12',
userId: 'user123'
};
deferred.resolve(mockCard);
});
return deferred.promise;
}
}]);
})();