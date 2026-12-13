(function(){
'use strict';
angular.module('creditCardApp').service('CardAnalysisService',['DataRepositoryFactory','$q',function(DataRepositoryFactory,$q){
this.analyzeCard=function(cardId){
return DataRepositoryFactory.fetchCardAnalysis(cardId).then(analysis=>{
if(!analysis){
const mockAnalysis={cardId:cardId,totalSpend:85000,averageMonthlySpend:8500,utilizationRate:30.0,spendTrend:'stable'};
return mockAnalysis;
}
return analysis;}).catch(()=>{
const mockAnalysis={cardId:cardId,totalSpend:85000,averageMonthlySpend:8500,utilizationRate:30.0,spendTrend:'stable'};
return $q.resolve(mockAnalysis);});
};
this.compareCards=function(cards){
if(!cards||cards.length===0)return[];
return cards.map(card=>{
const utilizationRate=card.creditLimit>0?((card.outstandingAmount/card.creditLimit)*100).toFixed(2):0;
return{cardId:card.cardId,cardName:card.cardName,monthlySpend:card.monthlySpend,utilizationRate:parseFloat(utilizationRate),availableCredit:card.availableCredit};});
};
}]);
CardAnalysisService.$inject=['DataRepositoryFactory','$q'];
})();