(function() {
'use strict';
angular.module('creditCardApp').factory('CreditCardService', ['$http', '$q', 'API_CONFIG', '$cacheFactory', CreditCardService]);
function CreditCardService($http, $q, API_CONFIG, $cacheFactory) {
var cache = $cacheFactory('creditCardCache');
var mockCards = [{cardId: 'CC001', cardNumber: '**** **** **** 1234', cardType: 'Platinum', cardNetwork: 'Visa', creditLimit: 50000, currentBalance: 15000, availableCredit: 35000, outstandingAmount: 15000, status: 'Active', expiryDate: new Date('2026-12-31')}, {cardId: 'CC002', cardNumber: '**** **** **** 5678', cardType: 'Gold', cardNetwork: 'Mastercard', creditLimit: 30000, currentBalance: 8000, availableCredit: 22000, outstandingAmount: 8000, status: 'Active', expiryDate: new Date('2027-06-30')}, {cardId: 'CC003', cardNumber: '**** **** **** 9012', cardType: 'Silver', cardNetwork: 'Visa', creditLimit: 20000, currentBalance: 5000, availableCredit: 15000, outstandingAmount: 5000, status: 'Active', expiryDate: new Date('2025-09-30')}];
return {getAllCards: getAllCards, getCardById: getCardById, refreshCardData: refreshCardData};
function getAllCards() {
var cached = cache.get('allCards');
if (cached) return $q.resolve(cached);
return $q.resolve(mockCards).then(function(cards) {
cache.put('allCards', cards);
return cards;
});
}
function getCardById(cardId) {
return getAllCards().then(function(cards) {
return cards.find(function(c) { return c.cardId === cardId; });
});
}
function refreshCardData() {
cache.removeAll();
return getAllCards();
}
}
})();