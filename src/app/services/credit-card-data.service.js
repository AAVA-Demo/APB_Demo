(function() {
'use strict';
angular.module('creditCardApp').service('CreditCardDataService', ['$http', '$q', 'API_CONFIG', function($http, $q, API_CONFIG) {
var self = this;
self.getAllCards = function() {
var deferred = $q.defer();
$http.get(API_CONFIG.baseUrl + API_CONFIG.endpoints.cardsSummary).then(function(response) {
deferred.resolve(response.data);
}, function(error) {
var mockData = [
{cardId: 'card1', cardNumber: '**** **** **** 1234', cardType: 'Visa', balance: 1250.50, creditLimit: 5000, availableCredit: 3749.50, currentMonthSpend: 850.25},
{cardId: 'card2', cardNumber: '**** **** **** 5678', cardType: 'MasterCard', balance: 2100.75, creditLimit: 10000, availableCredit: 7899.25, currentMonthSpend: 1320.60},
{cardId: 'card3', cardNumber: '**** **** **** 9012', cardType: 'Amex', balance: 500.00, creditLimit: 3000, availableCredit: 2500.00, currentMonthSpend: 450.00}
];
deferred.resolve(mockData);
});
return deferred.promise;
};
}]);
})();