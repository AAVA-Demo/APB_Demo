(function(){
'use strict';
angular.module('dashboardModule').service('DashboardService',DashboardService);
DashboardService.$inject=['CreditCardDataService','TransactionService','$q'];
function DashboardService(CreditCardDataService,TransactionService,$q){
var cache={data:null,timestamp:null};
var TTL=30000;
this.getKPIs=function(){
var now=Date.now();
if(cache.data&&cache.timestamp&&(now-cache.timestamp)<TTL){
return $q.resolve(cache.data);}
var promises={cards:CreditCardDataService.getAllCardsSummary(),spend:TransactionService.getMonthlySpend()};
return $q.all(promises).then(function(results){
var cards=results.cards||[];
var spend=results.spend||{};
var totalCreditLimit=0,availableCredit=0,outstandingAmount=0;
cards.forEach(function(card){
totalCreditLimit+=card.creditLimit||0;
availableCredit+=card.availableCredit||0;
outstandingAmount+=card.outstandingAmount||0;});
var kpis={monthlySpend:spend.totalSpend||0,totalCreditLimit:totalCreditLimit,availableCredit:availableCredit,outstandingAmount:outstandingAmount,lastUpdated:new Date()};
cache.data=kpis;
cache.timestamp=now;
return kpis;});};}
})();