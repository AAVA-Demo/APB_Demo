(function() {
'use strict';
angular.module('dashboardModule').factory('CreditCardFactory', ['$http', '$log', '$q', function($http, $log, $q) {
var factory = {};
factory.fetchAllCards = function(userId) {
var deferred = $q.defer();
var mockCards = [
{cardId: 'card1', cardNumber: '****1234', cardType: 'Visa', creditLimit: 5000, availableCredit: 3500, outstandingBalance: 1500},
{cardId: 'card2', cardNumber: '****5678', cardType: 'MasterCard', creditLimit: 10000, availableCredit: 7000, outstandingBalance: 3000},
{cardId: 'card3', cardNumber: '****9012', cardType: 'Amex', creditLimit: 15000, availableCredit: 12000, outstandingBalance: 3000}
];
deferred.resolve(mockCards);
return deferred.promise;
};
return factory;
}]);
})();