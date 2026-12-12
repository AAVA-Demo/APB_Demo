(function(){
'use strict';
angular.module('creditCardDashboard').service('KPIAggregationService',['$q','CreditCardDataFactory','TransactionProcessingFactory',function($q,CreditCardDataFactory,TransactionProcessingFactory){
var self=this;
self.getKPIs=function(){
var deferred=$q.defer();
$q.all([CreditCardDataFactory.getCards(),TransactionProcessingFactory.getTransactions()]).then(function(results){
var cards=results[0];
var transactions=results[1];
var kpiData=self.aggregateKPIs(cards,transactions);
deferred.resolve(kpiData);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
self.aggregateKPIs=function(cards,transactions){
var totalCreditLimit=0;
var availableCredit=0;
var outstandingAmount=0;
angular.forEach(cards,function(card){
totalCreditLimit+=card.creditLimit||0;
availableCredit+=card.availableCredit||0;
outstandingAmount+=card.outstandingBalance||0;
});
var currentMonth=new Date().getMonth();
var currentYear=new Date().getFullYear();
var monthlySpend=0;
angular.forEach(transactions,function(txn){
var txnDate=new Date(txn.date);
if(txnDate.getMonth()===currentMonth&&txnDate.getFullYear()===currentYear){
monthlySpend+=txn.amount||0;
}
});
return{
monthlySpend:monthlySpend,
totalCreditLimit:totalCreditLimit,
availableCredit:availableCredit,
outstandingAmount:outstandingAmount,
lastUpdated:new Date()
};
};
}]);
})();