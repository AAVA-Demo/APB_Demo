(function(){
'use strict';
angular.module('creditCardApp').service('KPIAggregationService',['CreditCardDataService','TransactionService','$q',function(CreditCardDataService,TransactionService,$q){
var cache=null;var cacheTime=null;var CACHE_TTL=30000;
this.getKPIs=function(){if(cache&&cacheTime&&(Date.now()-cacheTime<CACHE_TTL)){return $q.resolve(angular.copy(cache));}
return $q.all({cards:CreditCardDataService.fetchAllCards(),transactions:TransactionService.fetchMonthlyTransactions()}).then(function(results){var cards=results.cards;var txnSummary=results.transactions;var totalCreditLimit=cards.reduce(function(sum,c){return sum+c.creditLimit;},0);var availableCredit=cards.reduce(function(sum,c){return sum+c.availableCredit;},0);var outstandingAmount=cards.reduce(function(sum,c){return sum+c.outstandingBalance;},0);var monthlySpend=txnSummary.totalSpend;var kpis={monthlySpend:monthlySpend,totalCreditLimit:totalCreditLimit,availableCredit:availableCredit,outstandingAmount:outstandingAmount,utilizationRate:totalCreditLimit>0?((totalCreditLimit-availableCredit)/totalCreditLimit*100).toFixed(2):0,cardCount:cards.length,lastUpdated:new Date()};cache=kpis;cacheTime=Date.now();return angular.copy(kpis);});
};
this.refreshKPIs=function(){cache=null;return this.getKPIs();};
}]);
})();