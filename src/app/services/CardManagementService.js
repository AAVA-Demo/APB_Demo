(function() {
'use strict';
angular.module('creditCardApp').factory('CardManagementService', ['$http', '$q', 'AuthService', function($http, $q, AuthService) {
var API_BASE = '/api/cards';
var service = {
getAllCards: getAllCards,
getCardDetails: getCardDetails
};
return service;
function getAllCards(userId) {
var deferred = $q.defer();
$http.get(API_BASE, {params: {userId: userId}})
.then(function(response) {
deferred.resolve(response.data);
})
.catch(function(error) {
var mockCards = [
{cardId: 'card1', cardNumber: '**** **** **** 1234', cardHolderName: 'John Doe', cardType: 'Visa', creditLimit: 10000, availableCredit: 7500, outstandingAmount: 2500, monthlySpend: 1200, isActive: true, expiryDate: '2026-12', userId: userId},
{cardId: 'card2', cardNumber: '**** **** **** 5678', cardHolderName: 'John Doe', cardType: 'MasterCard', creditLimit: 20000, availableCredit: 15000, outstandingAmount: 5000, monthlySpend: 1800, isActive: true, expiryDate: '2027-06', userId: userId},
{cardId: 'card3', cardNumber: '**** **** **** 9012', cardHolderName: 'John Doe', cardType: 'Visa', creditLimit: 15000, availableCredit: 13500, outstandingAmount: 1500, monthlySpend: 950, isActive: true, expiryDate: '2025-09', userId: userId}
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