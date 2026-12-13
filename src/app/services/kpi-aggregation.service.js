(function(){
'use strict';
angular.module('creditCardApp').service('KPIAggregationService',['CreditCardDataSource','TransactionHistoryService','$q',function(CreditCardDataSource,TransactionHistoryService,$q){
var self=this;
self.getKPIs=function(userId){
var deferred=$q.defer();
$q.all([CreditCardDataSource.getAllCards(userId),TransactionHistoryService.getMonthlySpend(userId)]).then(function(results){
var cards=results[0];
var monthlySpend=results[1];
var totalCreditLimit=cards.reduce(function(sum,c){return sum+c.creditLimit;},0);
var availableCredit=cards.reduce(function(sum,c){return sum+c.availableCredit;},0);
var outstandingAmount=cards.reduce(function(sum,c){return sum+c.outstandingAmount;},0);
var kpis=[{name:'Monthly Spend',value:monthlySpend,icon:'glyphicon-usd',unit:'$'},{name:'Total Credit Limit',value:totalCreditLimit,icon:'glyphicon-credit-card',unit:'$'},{name:'Available Credit',value:availableCredit,icon:'glyphicon-ok-circle',unit:'$'},{name:'Outstanding Amount',value:outstandingAmount,icon:'glyphicon-exclamation-sign',unit:'$'}];
deferred.resolve(kpis);
},function(error){deferred.reject(error);});
return deferred.promise;
};
}]);
})();