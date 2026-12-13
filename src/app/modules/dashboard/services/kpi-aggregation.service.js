(function(){
'use strict';
angular.module('dashboardModule').service('KPIAggregationService',['CreditCardDataFactory','TransactionProcessingFactory','$q',function(CreditCardDataFactory,TransactionProcessingFactory,$q){
var vm=this;
vm.getKPIs=function(){
var cardPromise=CreditCardDataFactory.fetchAllCards();
var spendPromise=TransactionProcessingFactory.getMonthlySpend();
return $q.all([cardPromise,spendPromise]).then(function(results){
var cards=results[0];
var monthlySpendData=results[1];
var totalCreditLimit=0;
var availableCredit=0;
var outstandingAmount=0;
angular.forEach(cards,function(card){
totalCreditLimit+=card.creditLimit||0;
availableCredit+=card.availableCredit||0;
outstandingAmount+=card.outstandingBalance||0;
});
return{monthlySpend:monthlySpendData.totalSpend||0,totalCreditLimit:totalCreditLimit,availableCredit:availableCredit,outstandingAmount:outstandingAmount,lastUpdated:new Date()};
});
};
}]);
KPIAggregationService.$inject=['CreditCardDataFactory','TransactionProcessingFactory','$q'];
})();