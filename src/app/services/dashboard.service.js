(function(){
'use strict';
angular.module('creditCardApp').service('DashboardService',[function(){
const self=this;
self.calculateKPIs=function(cardData){
if(!cardData||!Array.isArray(cardData))return null;
const totalMonthlySpend=cardData.reduce((sum,card)=>sum+(card.monthlySpend||0),0);
const totalCreditLimit=cardData.reduce((sum,card)=>sum+(card.creditLimit||0),0);
const totalAvailableCredit=cardData.reduce((sum,card)=>sum+(card.availableCredit||0),0);
const totalOutstanding=cardData.reduce((sum,card)=>sum+(card.outstandingAmount||0),0);
const creditUtilization=totalCreditLimit>0?(totalOutstanding/totalCreditLimit)*100:0;
return{totalMonthlySpend:totalMonthlySpend,totalCreditLimit:totalCreditLimit,totalAvailableCredit:totalAvailableCredit,totalOutstanding:totalOutstanding,creditUtilization:creditUtilization,cardCount:cardData.length,lastRefreshed:new Date()};
};
}]);
})();