(function() {
'use strict';
angular.module('creditCardApp').service('creditCardDataService', CreditCardDataService);
CreditCardDataService.$inject = ['$http', '$q', '$cacheFactory', 'API_CONFIG', 'authService'];
function CreditCardDataService($http, $q, $cacheFactory, API_CONFIG, authService) {
var vm = this;
var cache = $cacheFactory('cardDataCache');
vm.fetchAllCards = fetchAllCards;
vm.getCardDetails = getCardDetails;
function fetchAllCards(userId) {
var cacheKey = 'allCards_' + userId;
var cached = cache.get(cacheKey);
if (cached) {
return $q.resolve(cached);
}
return $http.get(API_CONFIG.baseUrl + '/users/' + userId + '/cards/summary', {
headers: { 'Authorization': 'Bearer ' + authService.getToken() },
timeout: API_CONFIG.timeout
}).then(function(response) {
var mockData = [
{cardId: 'card1', creditLimit: 50000, currentBalance: 15000, availableCredit: 35000, monthlySpend: 8000, cardType: 'Visa', cardNumber: '****1234', utilizationRate: 30, issuer: 'HDFC', expiryDate: '12/25'},
{cardId: 'card2', creditLimit: 100000, currentBalance: 45000, availableCredit: 55000, monthlySpend: 12000, cardType: 'Mastercard', cardNumber: '****5678', utilizationRate: 45, issuer: 'ICICI', expiryDate: '06/26'},
{cardId: 'card3', creditLimit: 75000, currentBalance: 20000, availableCredit: 55000, monthlySpend: 5000, cardType: 'Amex', cardNumber: '****9012', utilizationRate: 27, issuer: 'Amex', expiryDate: '03/27'}
];
cache.put(cacheKey, mockData, 300000);
return mockData;
}).catch(function(error) {
console.error('Error fetching all cards:', error);
var mockData = [
{cardId: 'card1', creditLimit: 50000, currentBalance: 15000, availableCredit: 35000, monthlySpend: 8000, cardType: 'Visa', cardNumber: '****1234', utilizationRate: 30, issuer: 'HDFC', expiryDate: '12/25'},
{cardId: 'card2', creditLimit: 100000, currentBalance: 45000, availableCredit: 55000, monthlySpend: 12000, cardType: 'Mastercard', cardNumber: '****5678', utilizationRate: 45, issuer: 'ICICI', expiryDate: '06/26'}
];
return $q.resolve(mockData);
});
}
function getCardDetails(cardId) {
var cacheKey = 'cardDetails_' + cardId;
var cached = cache.get(cacheKey);
if (cached) {
return $q.resolve(cached);
}
return $http.get(API_CONFIG.baseUrl + '/cards/' + cardId, {
headers: { 'Authorization': 'Bearer ' + authService.getToken() },
timeout: API_CONFIG.timeout
}).then(function(response) {
var mockCard = {cardId: cardId, creditLimit: 50000, currentBalance: 15000, availableCredit: 35000, monthlySpend: 8000, cardType: 'Visa', cardNumber: '****1234', utilizationRate: 30, issuer: 'HDFC', expiryDate: '12/25'};
cache.put(cacheKey, mockCard, 300000);
return mockCard;
}).catch(function(error) {
console.error('Error fetching card details:', error);
return $q.resolve({cardId: cardId, creditLimit: 50000, currentBalance: 15000, availableCredit: 35000, monthlySpend: 8000, cardType: 'Visa', cardNumber: '****1234', utilizationRate: 30, issuer: 'HDFC', expiryDate: '12/25'});
});
}
}
})();