(function(){
'use strict';
angular.module('creditCardApp').service('DashboardService',['$http','$q','AuthService',function($http,$q,AuthService){
var self=this;
self.getCardData=function(userId){
var deferred=$q.defer();
var token=AuthService.getToken();
var mockData=[
{cardId:'card-001',creditLimit:50000,currentBalance:12500,availableCredit:37500,monthlySpend:8500,outstandingAmount:12500},
{cardId:'card-002',creditLimit:30000,currentBalance:9000,availableCredit:21000,monthlySpend:5200,outstandingAmount:9000},
{cardId:'card-003',creditLimit:75000,currentBalance:22500,availableCredit:52500,monthlySpend:15000,outstandingAmount:22500}
];
deferred.resolve(mockData);
return deferred.promise;
};
}]);
})();