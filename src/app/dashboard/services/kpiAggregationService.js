(function(){
'use strict';
angular.module('creditCardApp.dashboard').service('kpiAggregationService',['$q','creditCardDataFactory','transactionAggregationService',function($q,$creditCardDataFactory,transactionAggregationService){
var self=this;self.getKPIs=function(){
var deferred=$q.defer();$q.all([$creditCardDataFactory.fetchAllCards(),transactionAggregationService.getMonthlySpend()]).then(function(results){
var cards=results[0];var monthlySpend=results[1];var totalCreditLimit=0;var availableCredit=0;var outstandingAmount=0;cards.forEach(function(card){
totalCreditLimit+=card.creditLimit||0;availableCredit+=card.availableCredit||0;outstandingAmount+=card.outstandingAmount||0;});var kpis={monthlySpend:monthlySpend,totalCreditLimit:totalCreditLimit,availableCredit:availableCredit,outstandingAmount:outstandingAmount,lastUpdated:new Date()};deferred.resolve(kpis);},function(error){
deferred.reject(error);});return deferred.promise;};}]);
})();