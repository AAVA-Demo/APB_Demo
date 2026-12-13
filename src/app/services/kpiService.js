(function(){
'use strict';
angular.module('creditCardApp').service('KPIService',['CreditCardDataFactory','$q',function(CreditCardDataFactory,$q){
const self=this;
self.getDashboardKPIs=function(){
return CreditCardDataFactory.fetchAllCards().then(function(cards){
const kpis=self.calculateKPIs(cards);
return{kpis:kpis,cardSummaries:cards,totalCards:cards.length};
}).catch(function(error){
return $q.reject(error);
});
};
self.calculateKPIs=function(cards){
const totalCreditLimit=cards.reduce(function(sum,card){return sum+(card.creditLimit||0);},0);
const outstandingAmount=cards.reduce(function(sum,card){return sum+(card.currentBalance||0);},0);
const availableCredit=cards.reduce(function(sum,card){return sum+(card.availableCredit||0);},0);
const monthlySpend=cards.reduce(function(sum,card){return sum+(card.monthlySpend||0);},0);
const utilizationPercentage=totalCreditLimit>0?(outstandingAmount/totalCreditLimit*100):0;
return{
monthlySpend:monthlySpend,
totalCreditLimit:totalCreditLimit,
availableCredit:availableCredit,
outstandingAmount:outstandingAmount,
utilizationPercentage:utilizationPercentage.toFixed(2),
lastUpdated:new Date()
};
};
self.refreshKPIs=function(){
CreditCardDataFactory.clearCache();
return self.getDashboardKPIs();
};
}]);
})();