(function(){
'use strict';
angular.module('dashboard').service('kpiService',['creditCardFactory','authFactory','$q',KpiService]);
function KpiService(creditCardFactory,authFactory,$q){
var self=this;
self.getDashboardKPIs=function(){
var deferred=$q.defer();
var token=authFactory.getToken();
if(!token){
deferred.reject({message:'Authentication required'});
return deferred.promise;
}
creditCardFactory.fetchAllCards(token).then(function(cards){
var kpi=self.aggregateKPIs(cards);
deferred.resolve(kpi);
}).catch(function(err){
deferred.reject(err);
});
return deferred.promise;
};
self.aggregateKPIs=function(cards){
var totalMonthlySpend=0;
var totalCreditLimit=0;
var totalAvailableCredit=0;
var totalOutstandingAmount=0;
cards.forEach(function(card){
totalMonthlySpend+=card.monthlySpend||0;
totalCreditLimit+=card.creditLimit||0;
totalAvailableCredit+=card.availableCredit||0;
totalOutstandingAmount+=card.outstandingAmount||0;
});
var creditUtilization=totalCreditLimit>0?((totalCreditLimit-totalAvailableCredit)/totalCreditLimit*100):0;
return{totalMonthlySpend:totalMonthlySpend,totalCreditLimit:totalCreditLimit,totalAvailableCredit:totalAvailableCredit,totalOutstandingAmount:totalOutstandingAmount,creditUtilization:creditUtilization.toFixed(2),cards:cards};
};
}
})();