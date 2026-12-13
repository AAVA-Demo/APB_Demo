(function(){
'use strict';
angular.module('creditCardApp').service('DashboardService',['$q','CreditCardDataService','TransactionProcessingService',function($q,CreditCardDataService,TransactionProcessingService){
var self=this;
self.loadKPIs=function(userId){
var deferred=$q.defer();
$q.all({
cards:CreditCardDataService.getAllCards(userId),
spend:TransactionProcessingService.getMonthlySpend(userId)
}).then(function(results){
var cards=results.cards||[];
var spendData=results.spend||{};
var totalCreditLimit=0;
var availableCredit=0;
var outstandingAmount=0;
angular.forEach(cards,function(card){
totalCreditLimit+=card.creditLimit||0;
availableCredit+=card.availableCredit||0;
outstandingAmount+=card.outstandingBalance||0;
});
var creditUtilization=totalCreditLimit>0?((outstandingAmount/totalCreditLimit)*100).toFixed(2):0;
var kpi={
userId:userId,
monthlySpend:spendData.totalSpend||0,
totalCreditLimit:totalCreditLimit,
availableCredit:availableCredit,
outstandingAmount:outstandingAmount,
creditUtilization:creditUtilization,
lastUpdated:new Date(),
cards:cards
};
deferred.resolve(kpi);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
}]);
})();