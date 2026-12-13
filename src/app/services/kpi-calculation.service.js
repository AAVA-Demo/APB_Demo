(function(){
'use strict';
angular.module('creditCardApp').service('KPICalculationService',['CreditCardDataService','TransactionProcessingService','$q',function(CreditCardDataService,TransactionProcessingService,$q){
var vm=this;
vm.calculateKPIs=function(){
var deferred=$q.defer();
$q.all([CreditCardDataService.getAllCards(),TransactionProcessingService.getMonthlyTransactions()])
.then(function(results){
var cards=results[0]||[];
var transactions=results[1]||[];
var totalCreditLimit=cards.reduce(function(sum,card){return sum+(card.creditLimit||0);},0);
var outstandingAmount=cards.reduce(function(sum,card){return sum+(card.currentBalance||0);},0);
var availableCredit=totalCreditLimit-outstandingAmount;
var monthlySpend=transactions.reduce(function(sum,txn){return sum+(txn.amount||0);},0);
var kpis={monthlySpend:parseFloat(monthlySpend.toFixed(2)),totalCreditLimit:parseFloat(totalCreditLimit.toFixed(2)),availableCredit:parseFloat(availableCredit.toFixed(2)),outstandingAmount:parseFloat(outstandingAmount.toFixed(2)),lastUpdated:new Date()};
deferred.resolve(kpis);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
}]);
})();