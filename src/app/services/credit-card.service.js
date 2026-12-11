(function() {
'use strict';
angular.module('creditCardApp').service('CreditCardService', ['$http', '$q', 'API_CONFIG', function($http, $q, API_CONFIG) {
var self = this;
self.getCardsByIds = function(cardIds) {
var deferred = $q.defer();
if (!cardIds || !cardIds.length) {
deferred.resolve([]);
return deferred.promise;
}
var idsParam = cardIds.join(',');
$http.get(API_CONFIG.baseUrl + API_CONFIG.endpoints.cards + '?ids=' + idsParam).then(function(response) {
deferred.resolve(response.data);
}, function(error) {
var mockCards = [
{cardId: 'card1', cardNumber: '**** **** **** 1234', cardType: 'Visa', cardHolderName: 'John Doe', balance: 1250.50, creditLimit: 5000, availableCredit: 3749.50, expiryDate: '12/25', status: 'Active'},
{cardId: 'card2', cardNumber: '**** **** **** 5678', cardType: 'MasterCard', cardHolderName: 'John Doe', balance: 2100.75, creditLimit: 10000, availableCredit: 7899.25, expiryDate: '08/26', status: 'Active'},
{cardId: 'card3', cardNumber: '**** **** **** 9012', cardType: 'Amex', cardHolderName: 'John Doe', balance: 500.00, creditLimit: 3000, availableCredit: 2500.00, expiryDate: '03/27', status: 'Active'}
];
var filtered = mockCards.filter(function(card) {
return cardIds.indexOf(card.cardId) !== -1;
});
deferred.resolve(filtered);
});
return deferred.promise;
};
}]);
})();