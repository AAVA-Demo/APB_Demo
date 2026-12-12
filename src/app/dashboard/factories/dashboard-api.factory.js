(function(){
'use strict';
angular.module('dashboardModule').factory('DashboardApiFactory',['$http','$q','API_CONFIG','AuthService',function($http,$q,API_CONFIG,AuthService){
var factory={};
var mockKPIs={userId:'user123',monthlySpend:4523.67,totalCreditLimit:50000,availableCredit:38200,outstandingAmount:11800,utilizationPercentage:23.6,lastUpdated:new Date()};
var mockCards=[{cardId:'card001',cardType:'Visa Platinum',maskedNumber:'**** **** **** 1234',balance:5200,creditLimit:20000,availableCredit:14800},{cardId:'card002',cardType:'MasterCard Gold',maskedNumber:'**** **** **** 5678',balance:3600,creditLimit:15000,availableCredit:11400},{cardId:'card003',cardType:'Amex Blue',maskedNumber:'**** ****** *9012',balance:3000,creditLimit:15000,availableCredit:12000}];
factory.fetchKPIs=function(userId){
var deferred=$q.defer();
setTimeout(function(){
deferred.resolve(mockKPIs);
},300);
return deferred.promise;
};
factory.fetchCardsSummary=function(userId){
var deferred=$q.defer();
setTimeout(function(){
deferred.resolve(mockCards);
},300);
return deferred.promise;
};
return factory;
}]);
})();