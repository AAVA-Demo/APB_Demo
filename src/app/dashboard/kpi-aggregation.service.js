(function(){
'use strict';
angular.module('creditCard.dashboard').service('KPIAggregationService',['CardDataService','$q',function(CardDataService,$q){
this.getKPIs=function(userId){
return CardDataService.fetchCardsSummary(userId).then(function(cards){
var kpis=cards.reduce(function(acc,c){
acc.monthlySpend+=c.monthlySpend;
acc.totalCreditLimit+=c.creditLimit;
acc.availableCredit+=c.availableCredit;
acc.outstandingAmount+=c.outstandingAmount;
return acc;
},{monthlySpend:0,totalCreditLimit:0,availableCredit:0,outstandingAmount:0});
kpis.lastUpdated=new Date();
return kpis;
},function(err){
return $q.reject(err);
});
};
}]);
})();