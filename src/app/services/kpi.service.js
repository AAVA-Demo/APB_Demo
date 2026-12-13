(function(){
'use strict';
angular.module('creditCardApp').factory('KPIService',['CreditCardDataAPIService','TransactionAPIService','CacheService','$q',function(CreditCardDataAPIService,TransactionAPIService,CacheService,$q){
var service={};
service.getKPIs=function(){
var cached=CacheService.get('kpiData');
if(cached)return $q.resolve(cached);
return $q.all({
cards:CreditCardDataAPIService.getCards(),
transactions:TransactionAPIService.getCurrentMonthTransactions()
}).then(function(results){
var cards=results.cards||[];
var transactions=results.transactions||[];
var totalCreditLimit=cards.reduce(function(sum,c){return sum+(c.creditLimit||0);},0);
var totalOutstanding=cards.reduce(function(sum,c){return sum+(c.outstandingAmount||0);},0);
var availableCredit=cards.reduce(function(sum,c){return sum+(c.availableCredit||0);},0);
var monthlySpend=transactions.reduce(function(sum,t){return sum+(t.amount||0);},0);
var kpiData={
monthlySpend:monthlySpend,
totalCreditLimit:totalCreditLimit,
availableCredit:availableCredit,
outstandingAmount:totalOutstanding,
lastRefreshed:new Date()
};
CacheService.put('kpiData',kpiData,300000);
return kpiData;
},function(err){
return $q.reject(err);
});
};
return service;
}]);
})();