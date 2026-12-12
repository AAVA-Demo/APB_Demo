(function() {
'use strict';
angular.module('creditCardDashboard')
.service('DashboardService', ['$http', '$q', 'KPIAggregator', 'AuthService', function($http, $q, KPIAggregator, AuthService) {
var self = this;
self.getKPIs = function() {
if (!AuthService.validateToken()) {
return $q.reject('Unauthorized');
}
return $http.get('/api/creditcards').then(function(response) {
return KPIAggregator.computeKPIs(response.data);
}, function(error) {
var mockCards = self.generateMockCards();
return KPIAggregator.computeKPIs(mockCards);
});
};
self.generateMockCards = function() {
return [
{
cardId: 'card-001',
cardNumber: '**** **** **** 1234',
cardHolderName: 'John Doe',
creditLimit: 50000,
availableCredit: 35000,
outstandingAmount: 15000,
monthlySpend: 12000,
lastUpdated: new Date()
},
{
cardId: 'card-002',
cardNumber: '**** **** **** 5678',
cardHolderName: 'John Doe',
creditLimit: 30000,
availableCredit: 25000,
outstandingAmount: 5000,
monthlySpend: 4500,
lastUpdated: new Date()
},
{
cardId: 'card-003',
cardNumber: '**** **** **** 9012',
cardHolderName: 'John Doe',
creditLimit: 20000,
availableCredit: 18000,
outstandingAmount: 2000,
monthlySpend: 1800,
lastUpdated: new Date()
}
];
};
}]);
})();