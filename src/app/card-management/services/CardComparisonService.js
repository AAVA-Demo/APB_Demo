(function(){
'use strict';
angular.module('app.cardManagement')
.service('CardComparisonService',[function(){
var vm=this;
vm.compareCards=function(cards){
if(!cards||cards.length===0){
return{cards:[],comparisonMetrics:{highestSpend:{cardId:null,amount:0},highestUtilization:{cardId:null,rate:0},mostTransactions:{cardId:null,count:0}}};
}
var highestSpend=cards.reduce(function(max,card){return card.monthlySpend>max.monthlySpend?card:max;});
var highestUtilization=cards.reduce(function(max,card){return card.utilizationRate>max.utilizationRate?card:max;});
return{cards:cards,comparisonMetrics:{highestSpend:{cardId:highestSpend.cardId,amount:highestSpend.monthlySpend},highestUtilization:{cardId:highestUtilization.cardId,rate:highestUtilization.utilizationRate},mostTransactions:{cardId:highestSpend.cardId,count:0}}};
};
}]);
})();