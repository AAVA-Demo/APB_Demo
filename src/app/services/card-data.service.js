(function(){
'use strict';
angular.module('creditCardApp').factory('CardDataService',['$http','$q','API_CONFIG','AuthService',function($http,$q,API_CONFIG,AuthService){
var mockKPIData={monthlySpend:4250.75,totalCreditLimit:50000,availableCredit:38500,outstandingAmount:11500};
var mockCardsSummary=[{cardId:'card-001',creditLimit:20000,availableCredit:15000,outstandingAmount:5000,currentMonthSpend:2100},{cardId:'card-002',creditLimit:15000,availableCredit:12000,outstandingAmount:3000,currentMonthSpend:1200},{cardId:'card-003',creditLimit:15000,availableCredit:11500,outstandingAmount:3500,currentMonthSpend:950.75}];
function getCardsSummary(){
var deferred=$q.defer();
var token=AuthService.getToken();
setTimeout(function(){
deferred.resolve({data:mockCardsSummary});
},300);
return deferred.promise;
}
function getKPIs(){
var deferred=$q.defer();
var token=AuthService.getToken();
setTimeout(function(){
deferred.resolve({data:mockKPIData});
},400);
return deferred.promise;
}
return{getCardsSummary:getCardsSummary,getKPIs:getKPIs};
}]);
})();