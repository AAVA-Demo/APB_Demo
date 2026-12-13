(function() {
'use strict';
angular.module('creditCardApp').factory('CreditCardDataFactory', ['$resource', '$http', 'AuthService', function($resource, $http, AuthService) {
var mockData = {
cards: [
{cardId: 'card-001', cardNumber: '**** **** **** 1234', cardType: 'Visa', creditLimit: 50000, currentBalance: 15000, availableCredit: 35000},
{cardId: 'card-002', cardNumber: '**** **** **** 5678', cardType: 'MasterCard', creditLimit: 30000, currentBalance: 8000, availableCredit: 22000},
{cardId: 'card-003', cardNumber: '**** **** **** 9012', cardType: 'Amex', creditLimit: 100000, currentBalance: 25000, availableCredit: 75000}
],
monthlySpend: 48000
};
return {
getKPIs: function(params) {
return $resource('/api/creditcards/kpis', {}, {
query: {method: 'GET', isArray: false}
}).query(params, function(response) {
return response;
}, function(error) {
return mockData;
});
}
};
}]);
})();