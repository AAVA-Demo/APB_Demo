(function(){
'use strict';
angular.module('creditCard.dashboard').service('FinancialOverviewService',FinancialOverviewService);
FinancialOverviewService.$inject=['CreditCardDataFactory','TransactionDataFactory','$q'];
function FinancialOverviewService(CreditCardDataFactory,TransactionDataFactory,$q){
const vm=this;
vm.getKPIs=getKPIs;
vm.refreshKPIs=refreshKPIs;
function getKPIs(userId){
const promises={
cards:CreditCardDataFactory.fetchAllCards(userId),
transactions:TransactionDataFactory.fetchMonthlyTransactions(userId)
};
return $q.all(promises).then(results=>{
const cards=results.cards;
const txnSummary=results.transactions;
const totalCreditLimit=cards.reduce((sum,c)=>sum+c.creditLimit,0);
const availableCredit=cards.reduce((sum,c)=>sum+c.availableCredit,0);
const outstandingAmount=cards.reduce((sum,c)=>sum+c.outstandingBalance,0);
return{monthlySpend:txnSummary.currentMonthSpend,totalCreditLimit:totalCreditLimit,availableCredit:availableCredit,outstandingAmount:outstandingAmount,lastUpdated:new Date()};
});
}
function refreshKPIs(userId){
return getKPIs(userId);
}
}
})();