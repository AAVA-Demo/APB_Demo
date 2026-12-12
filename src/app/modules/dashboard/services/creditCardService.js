(function() {
'use strict';
angular.module('dashboardModule').factory('CreditCardService', ['$http', '$q', 'API_ENDPOINTS', 'AuthService', function($http, $q, API_ENDPOINTS, AuthService) {
var service = {};
service.getAllCards = function() {
var token = AuthService.getAuthToken();
var mockData = [
{cardId: 'CC001', cardName: 'Platinum Rewards', cardNumber: '**** **** **** 1234', cardType: 'Visa', creditLimit: 50000, currentBalance: 15000, availableCredit: 35000, outstandingAmount: 15000, monthlySpend: 8500, utilizationPercentage: 30, status: 'active'},
{cardId: 'CC002', cardName: 'Travel Elite', cardNumber: '**** **** **** 5678', cardType: 'MasterCard', creditLimit: 75000, currentBalance: 22500, availableCredit: 52500, outstandingAmount: 22500, monthlySpend: 12000, utilizationPercentage: 30, status: 'active'},
{cardId: 'CC003', cardName: 'Cashback Plus', cardNumber: '**** **** **** 9012', cardType: 'Amex', creditLimit: 40000, currentBalance: 8000, availableCredit: 32000, outstandingAmount: 8000, monthlySpend: 5200, utilizationPercentage: 20, status: 'active'}
];
return $q.resolve(mockData);
};
service.getCardById = function(cardId) {
return service.getAllCards().then(function(cards) {
return cards.find(function(c) { return c.cardId === cardId; });
});
};
return service;
}]);
})();