(function(){
'use strict';
angular.module('creditCardApp').factory('KPIAggregationService',['CreditCardService','TransactionService','$q',function(CreditCardService,TransactionService,$q){
return{
getKPIs:function(userId){
const deferred=$q.defer();
$q.all([CreditCardService.getAllCardSummaries(userId),TransactionService.getMonthlySpend(userId)])
.then(function(results){
const cardSummaries=results[0];
const monthlySpendData=results[1];
const kpiData={
monthlySpend:monthlySpendData.total||0,
totalCreditLimit:cardSummaries.reduce((sum,card)=>sum+(card.creditLimit||0),0),
availableCredit:cardSummaries.reduce((sum,card)=>sum+(card.availableBalance||0),0),
outstandingAmount:cardSummaries.reduce((sum,card)=>sum+(card.outstandingAmount||0),0),
lastUpdated:new Date()
};
deferred.resolve(kpiData);
},function(error){
deferred.reject(error);
});
return deferred.promise;
}
};
}]);
})();