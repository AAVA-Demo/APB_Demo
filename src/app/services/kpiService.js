(function(){
'use strict';
angular.module('creditCardApp')
.service('kpiService',['creditCardDataFactory','$q',function(creditCardDataFactory,$q){
var self=this;
self.getKPIs=function(){
return creditCardDataFactory.fetchAllCards().then(function(cards){
var kpis={
monthlySpend:0,
totalCreditLimit:0,
totalAvailableCredit:0,
totalOutstanding:0,
lastUpdated:new Date()
};
angular.forEach(cards,function(card){
kpis.totalCreditLimit+=card.creditLimit||0;
kpis.totalAvailableCredit+=card.availableCredit||0;
kpis.totalOutstanding+=card.outstandingAmount||0;
kpis.monthlySpend+=card.currentBalance||0;
});
return kpis;
});
};
}]);
})();