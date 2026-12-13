(function(){
'use strict';
angular.module('creditCardApp').service('KPICalculationService',['CreditCardDataService','$http','$q',function(CreditCardDataService,$http,$q){
var self=this;
self.calculateKPIs=function(userId){
var deferred=$q.defer();
CreditCardDataService.getAllCards(userId).then(function(cards){
var totalCreditLimit=cards.reduce(function(sum,c){return sum+c.creditLimit;},0);
var totalBalance=cards.reduce(function(sum,c){return sum+c.currentBalance;},0);
var availableCredit=cards.reduce(function(sum,c){return sum+c.availableCredit;},0);
var outstandingAmount=cards.reduce(function(sum,c){return sum+c.outstandingAmount;},0);
var monthlySpend=1590;
var kpis=[{name:'Monthly Spend',value:monthlySpend,icon:'glyphicon-usd',unit:'$'},{name:'Total Credit Limit',value:totalCreditLimit,icon:'glyphicon-credit-card',unit:'$'},{name:'Available Credit',value:availableCredit,icon:'glyphicon-ok-circle',unit:'$'},{name:'Outstanding Amount',value:outstandingAmount,icon:'glyphicon-exclamation-sign',unit:'$'}];
deferred.resolve(kpis);
},function(error){deferred.reject(error);});
return deferred.promise;
};
}]);
})();