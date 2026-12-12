(function(){
'use strict';
angular.module('creditCardApp').service('KpiCalculationService',['CreditCardDataFactory','TransactionService','$q',function(CreditCardDataFactory,TransactionService,$q){
var self=this;
self.calculateKpis=function(){
var deferred=$q.defer();
var kpiSummary={monthlySpend:0,totalCreditLimit:0,totalAvailableCredit:0,totalOutstanding:0,cardCount:0};
$q.all([CreditCardDataFactory.getCards(),TransactionService.getMonthlyTransactions()]).then(function(results){
var cards=results[0];
var transactions=results[1];
kpiSummary.cardCount=cards.length;
cards.forEach(function(card){
kpiSummary.totalCreditLimit+=card.creditLimit;
kpiSummary.totalAvailableCredit+=card.availableCredit;
kpiSummary.totalOutstanding+=card.outstandingBalance;
});
transactions.forEach(function(tx){
kpiSummary.monthlySpend+=tx.amount;
});
kpiSummary.monthlySpend=Math.round(kpiSummary.monthlySpend*100)/100;
deferred.resolve(kpiSummary);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
}]);
})();