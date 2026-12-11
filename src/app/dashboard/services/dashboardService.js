(function() {
'use strict';
angular.module('creditCardApp').service('dashboardService', ['$q', 'apiService', function($q, apiService) {
const mockData = {
kpis: {
monthlySpend: 4250.75,
totalCreditLimit: 50000,
availableCredit: 38500,
outstandingAmount: 11500
},
cards: [
{cardId: 'C001', cardName: 'Platinum Rewards', cardType: 'Visa', cardNumber: '**** **** **** 1234', creditLimit: 20000, availableCredit: 15000, outstandingBalance: 5000, dueDate: new Date('2024-02-15'), status: 'Active'},
{cardId: 'C002', cardName: 'Travel Elite', cardType: 'Mastercard', cardNumber: '**** **** **** 5678', creditLimit: 15000, availableCredit: 12000, outstandingBalance: 3000, dueDate: new Date('2024-02-20'), status: 'Active'},
{cardId: 'C003', cardName: 'Cashback Plus', cardType: 'Visa', cardNumber: '**** **** **** 9012', creditLimit: 15000, availableCredit: 11500, outstandingBalance: 3500, dueDate: new Date('2024-02-18'), status: 'Active'}
]
};
this.getDashboardData = function() {
return apiService.get('/dashboard/kpis').catch(function() {
return $q.resolve(mockData);
});
};
}]);
})();