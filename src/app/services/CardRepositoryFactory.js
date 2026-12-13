(function() {
'use strict';
angular.module('creditCardApp').factory('CardRepositoryFactory', ['$resource', '$http', '$q', function($resource, $http, $q) {
var mockCards = [
{cardId: 'card-001', userId: 'user-001', cardNumber: '**** **** **** 1234', cardHolderName: 'John Doe', cardType: 'Visa', issuerName: 'HDFC Bank', creditLimit: 50000, currentBalance: 15000, availableCredit: 35000, utilizationRate: 30, monthlySpend: 15000, lastUpdated: '2024-01-15'},
{cardId: 'card-002', userId: 'user-001', cardNumber: '**** **** **** 5678', cardHolderName: 'John Doe', cardType: 'MasterCard', issuerName: 'ICICI Bank', creditLimit: 30000, currentBalance: 8000, availableCredit: 22000, utilizationRate: 26.67, monthlySpend: 8000, lastUpdated: '2024-01-15'},
{cardId: 'card-003', userId: 'user-001', cardNumber: '**** **** **** 9012', cardHolderName: 'John Doe', cardType: 'Amex', issuerName: 'American Express', creditLimit: 100000, currentBalance: 25000, availableCredit: 75000, utilizationRate: 25, monthlySpend: 25000, lastUpdated: '2024-01-15'}
];
return {
getCardDetails: function(cardId) {
var deferred = $q.defer();
$http.get('/api/creditcards/' + cardId).then(function(response) {
deferred.resolve(response.data);
}, function(error) {
var card = mockCards.find(function(c) { return c.cardId === cardId; });
deferred.resolve(card || {});
});
return deferred.promise;
},
getAllCards: function(userId) {
var deferred = $q.defer();
$http.get('/api/creditcards?userId=' + userId).then(function(response) {
deferred.resolve(response.data);
}, function(error) {
deferred.resolve(mockCards);
});
return deferred.promise;
}
};
}]);
})();