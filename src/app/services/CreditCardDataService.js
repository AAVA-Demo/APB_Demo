(function() {
'use strict';
angular.module('creditCardDashboardApp').service('CreditCardDataService', ['$http', '$q', 'AuthService', function($http, $q, AuthService) {
const self = this;
const API_BASE = '/api';
self.getAllCards = function() {
const deferred = $q.defer();
const mockCards = [
{cardId: 'CC001', cardNumber: '**** **** **** 1234', cardHolderName: 'John Doe', creditLimit: 50000, currentBalance: 15000, availableCredit: 35000, monthlySpend: 8500, lastUpdated: new Date()},
{cardId: 'CC002', cardNumber: '**** **** **** 5678', cardHolderName: 'John Doe', creditLimit: 100000, currentBalance: 45000, availableCredit: 55000, monthlySpend: 12000, lastUpdated: new Date()},
{cardId: 'CC003', cardNumber: '**** **** **** 9012', cardHolderName: 'John Doe', creditLimit: 75000, currentBalance: 20000, availableCredit: 55000, monthlySpend: 6500, lastUpdated: new Date()}
];
deferred.resolve(mockCards);
return deferred.promise;
};
}]);
})();