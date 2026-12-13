(function(){
'use strict';
angular.module('dashboardModule').service('KpiAggregationService',['CreditCardDataFactory','TransactionApiFactory','KpiCalculationService','$q',function(CreditCardDataFactory,TransactionApiFactory,KpiCalculationService,$q){
const self=this;
self.fetchAllKPIs=function(){
return $q.all({cards:CreditCardDataFactory.getAllCards(),transactions:TransactionApiFactory.getMonthlyTransactions()}).then(function(result){
const cards=result.cards;
const transactions=result.transactions;
let monthlySpend=0;
transactions.forEach(function(t){
monthlySpend+=t.amount;
});
let totalCreditLimit=0,totalOutstanding=0;
cards.forEach(function(c){
totalCreditLimit+=c.totalLimit||0;
totalOutstanding+=c.outstandingAmount||0;
});
const availableCredit=totalCreditLimit-totalOutstanding;
return{monthlySpend:monthlySpend,totalCreditLimit:totalCreditLimit,availableCredit:availableCredit,outstandingAmount:totalOutstanding};
});
};
}]);
})();