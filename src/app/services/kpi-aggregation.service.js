(function(){
'use strict';
angular.module('creditCardApp').service('KPIAggregationService',['CreditCardDataService','TransactionDataService','$q',function(CreditCardDataService,TransactionDataService,$q){
var vm=this;
vm.aggregateKPIs=function(){
var deferred=$q.defer();
$q.all([CreditCardDataService.getAllCards(),TransactionDataService.getMonthlyTransactions()])
.then(function(results){
var cards=results[0]||[];
var transactions=results[1]||[];
var totalCreditLimit=cards.reduce(function(sum,card){return sum+(card.creditLimit||0);},0);
var outstandingAmount=cards.reduce(function(sum,card){return sum+(card.currentBalance||0);},0);
var availableCredit=totalCreditLimit-outstandingAmount;
var monthlySpend=transactions.reduce(function(sum,txn){return sum+(txn.amount||0);},0);
var kpis={monthlySpend:monthlySpend.toFixed(2),totalCreditLimit:totalCreditLimit.toFixed(2),availableCredit:availableCredit.toFixed(2),outstandingAmount:outstandingAmount.toFixed(2),lastRefreshed:new Date()};
deferred.resolve(kpis);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
}]);
})();