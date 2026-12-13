(function(){
'use strict';
angular.module('app.dashboard').service('KPIService',['$q','CardService','TransactionService',function($q,CardService,TransactionService){
var self=this;
this.getKPIData=function(userId){
var deferred=$q.defer();
$q.all({
cards:CardService.getAllCards(userId),
transactions:TransactionService.getMonthlyTransactions(userId)
}).then(function(results){
var cards=results.cards;
var transactions=results.transactions;
var totalCreditLimit=0;
var totalCurrentBalance=0;
var availableCredit=0;
cards.forEach(function(card){
totalCreditLimit+=card.creditLimit;
totalCurrentBalance+=card.currentBalance;
availableCredit+=card.availableCredit;
});
var monthlySpend=0;
transactions.forEach(function(txn){
monthlySpend+=txn.amount;
});
var kpiData={
userId:userId,
monthlySpend:monthlySpend,
totalCreditLimit:totalCreditLimit,
availableCredit:availableCredit,
outstandingAmount:totalCurrentBalance,
lastUpdated:new Date()
};
deferred.resolve(kpiData);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
}]);
})();