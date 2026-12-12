(function(){
'use strict';
angular.module('creditCardDashboard')
.service('KpiAggregationService',['$q','CreditCardDataFactory','TransactionFactory',function($q,CreditCardDataFactory,TransactionFactory){
var service=this;
service.getKpis=function(){
var promises={
cards:CreditCardDataFactory.getAllCards(),
transactions:TransactionFactory.getMonthlyTransactions()
};
return $q.all(promises)
.then(function(results){
var cards=results.cards||[];
var transactions=results.transactions||[];
var totalCreditLimit=0;
var availableCredit=0;
var outstandingAmount=0;
cards.forEach(function(card){
totalCreditLimit+=card.creditLimit||0;
availableCredit+=card.availableCredit||0;
outstandingAmount+=card.outstandingBalance||0;
});
var monthlySpend=0;
transactions.forEach(function(txn){
monthlySpend+=txn.amount||0;
});
return{
monthlySpend:monthlySpend,
totalCreditLimit:totalCreditLimit,
availableCredit:availableCredit,
outstandingAmount:outstandingAmount,
lastUpdated:new Date()
};
});
};
}]);
})();