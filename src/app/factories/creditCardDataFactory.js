angular.module('creditCardApp').factory('creditCardDataFactory', ['$http', '$q', 'authService', function($http, $q, authService) {
var factory = {};
factory.fetchCardData = function() {
var deferred = $q.defer();
var token = authService.getToken();
$http({
method: 'GET',
url: '/api/cards',
headers: {'Authorization': 'Bearer ' + token}
}).then(function(response) {
deferred.resolve(response.data);
}, function(error) {
var mockCards = [
{cardId: 'card-001', cardNumber: '**** **** **** 1234', cardType: 'Visa', bankName: 'Chase', creditLimit: 10000, currentBalance: 2500, availableCredit: 7500, outstandingAmount: 2500, monthlySpend: 1200},
{cardId: 'card-002', cardNumber: '**** **** **** 5678', cardType: 'Mastercard', bankName: 'Citi', creditLimit: 15000, currentBalance: 4500, availableCredit: 10500, outstandingAmount: 4500, monthlySpend: 2100},
{cardId: 'card-003', cardNumber: '**** **** **** 9012', cardType: 'Amex', bankName: 'American Express', creditLimit: 20000, currentBalance: 6000, availableCredit: 14000, outstandingAmount: 6000, monthlySpend: 3200}
];
deferred.resolve(mockCards);
});
return deferred.promise;
};
factory.fetchAllCards = function() {
return factory.fetchCardData();
};
return factory;
}]);