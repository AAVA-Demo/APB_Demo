(function(){
'use strict';
angular.module('creditCardApp').service('DashboardService',['$q','CreditCardDataFactory','TransactionService',function($q,CreditCardDataFactory,TransactionService){
this.getKPIs=function(){
var deferred=$q.defer();
$q.all([CreditCardDataFactory.fetchCardData(),TransactionService.fetchMonthlySpend()]).then(function(results){
var cardData=results[0];
var transactionData=results[1];
var kpiData={monthlySpend:transactionData.monthlySpend,totalCreditLimit:cardData.totalCreditLimit,availableCredit:cardData.availableCredit,outstandingAmount:transactionData.outstandingAmount,lastUpdated:new Date()};
deferred.resolve(kpiData);}).catch(function(error){
deferred.reject(error);});
return deferred.promise;
};
}]);
})();