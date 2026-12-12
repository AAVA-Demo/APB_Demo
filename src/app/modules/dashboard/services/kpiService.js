(function(){
'use strict';
angular.module('dashboardModule')
.service('KPIService',[function(){
const self=this;
self.calculateKPIs=function(cardSummaries){
if(!cardSummaries||cardSummaries.length===0){
return{monthlySpend:0,totalCreditLimit:0,availableCredit:0,outstandingAmount:0,lastUpdated:new Date()};
}
const monthlySpend=cardSummaries.reduce((sum,card)=>sum+(card.monthlySpend||0),0);
const totalCreditLimit=cardSummaries.reduce((sum,card)=>sum+(card.creditLimit||0),0);
const outstandingAmount=cardSummaries.reduce((sum,card)=>sum+(card.currentBalance||0),0);
const availableCredit=totalCreditLimit-outstandingAmount;
return{monthlySpend:monthlySpend,totalCreditLimit:totalCreditLimit,availableCredit:availableCredit,outstandingAmount:outstandingAmount,lastUpdated:new Date()};
};
}]);
})();