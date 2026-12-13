(function() {
'use strict';
angular.module('creditCardApp.dashboard').service('DashboardApiService', DashboardApiService);
DashboardApiService.$inject = ['$q', 'AuthService', 'MockDataService'];
function DashboardApiService($q, AuthService, MockDataService) {
var vm = this;
vm.getPortfolioData = getPortfolioData;
function getPortfolioData(userId) {
var deferred = $q.defer();
if (!AuthService.isAuthenticated()) {
deferred.reject('User not authenticated');
return deferred.promise;
}
var cards = MockDataService.getCards();
var portfolio = {
userId: userId,
cards: cards,
lastUpdated: new Date()
};
deferred.resolve(portfolio);
return deferred.promise;
}
}
})();