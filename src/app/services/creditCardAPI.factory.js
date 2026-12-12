(function() {
'use strict';
angular.module('creditCardApp').factory('CreditCardAPI', ['$http', 'API_BASE_URL', '$q', function($http, API_BASE_URL, $q) {
const mockCards = [
{cardId: 'CC001', cardNumber: '**** **** **** 1234', cardType: 'Visa', cardHolderName: 'John Doe', creditLimit: 50000, outstandingAmount: 15000, monthlySpend: 8500, lastUpdated: new Date()},
{cardId: 'CC002', cardNumber: '**** **** **** 5678', cardType: 'MasterCard', cardHolderName: 'John Doe', creditLimit: 30000, outstandingAmount: 5000, monthlySpend: 4200, lastUpdated: new Date()},
{cardId: 'CC003', cardNumber: '**** **** **** 9012', cardType: 'Amex', cardHolderName: 'John Doe', creditLimit: 75000, outstandingAmount: 25000, monthlySpend: 12300, lastUpdated: new Date()}
];
return {
fetchAllCards: function() {
return $q.resolve(mockCards.map(card => ({
...card,
availableCredit: card.creditLimit - card.outstandingAmount
})));
}
};
}]);
})();