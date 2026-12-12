(function(){
'use strict';
angular.module('dashboardModule').service('AggregationService',AggregationService);
AggregationService.$inject=[];
function AggregationService(){
this.calculateKPIs=function(cards){
if(!cards||cards.length===0){
return{totalCreditLimit:0,totalAvailableCredit:0,totalOutstanding:0,cardCount:0};
}
const totalCreditLimit=cards.reduce((sum,card)=>sum+card.creditLimit,0);
const totalAvailableCredit=cards.reduce((sum,card)=>sum+card.availableCredit,0);
const totalOutstanding=cards.reduce((sum,card)=>sum+card.outstandingAmount,0);
return{totalCreditLimit:totalCreditLimit,totalAvailableCredit:totalAvailableCredit,totalOutstanding:totalOutstanding,cardCount:cards.length};
};
}
})();