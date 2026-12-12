(function(){
'use strict';
angular.module('creditCardApp').service('KpiAggregationService',['CreditCardFactory','TransactionProcessingFactory','$q',function(CreditCardFactory,TransactionProcessingFactory,$q){
var vm=this;
vm.aggregateKpis=function(userId){
var deferred=$q.defer();
$q.all([CreditCardFactory.getAllCards(userId),TransactionProcessingFactory.getMonthlySpend(userId)]).then(function(results){
var cards=results[0];
var monthlySpend=results[1];
var totalCreditLimit=0;
var availableCredit=0;
var outstandingAmount=0;
angular.forEach(cards,function(card){
totalCreditLimit+=card.creditLimit||0;
availableCredit+=card.availableCredit||0;
outstandingAmount+=card.currentBalance||0;
});
var kpi={userId:userId,monthlySpend:monthlySpend,totalCreditLimit:totalCreditLimit,availableCredit:availableCredit,outstandingAmount:outstandingAmount,cardCount:cards.length,lastRefreshed:new Date()};
deferred.resolve(kpi);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
}]);
})();