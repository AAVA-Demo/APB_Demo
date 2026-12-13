(function(){
'use strict';
angular.module('creditCardModule').controller('CardPortfolioController',['$scope','CardManagementService','SpendAnalyticsService','$interval','$q',function($scope,CardManagementService,SpendAnalyticsService,$interval,$q){
var vm=this;
vm.loading=true;
vm.error=null;
vm.cards=[];
vm.spendData={};
vm.selectedCard=null;
function loadCardData(){
vm.loading=true;
vm.error=null;
$q.all({
cards:CardManagementService.getAllCards(),
spend:SpendAnalyticsService.getCardWiseSpend()
}).then(function(results){
vm.cards=results.cards||[];
var spendTrends=results.spend||[];
vm.spendData={};
spendTrends.forEach(function(trend){
if(!vm.spendData[trend.cardId]){
vm.spendData[trend.cardId]=[];
}
vm.spendData[trend.cardId].push(trend);
});
vm.loading=false;
}).catch(function(error){
vm.error='Failed to load card portfolio. Please try again.';
vm.loading=false;
});
}
loadCardData();
var syncInterval=$interval(function(){
CardManagementService.getAllCards().then(function(cards){
vm.cards=cards;
}).catch(function(error){
console.error('Auto-sync error:',error);
});
},5000);
$scope.$on('$destroy',function(){
if(syncInterval){
$interval.cancel(syncInterval);
}
});
vm.selectCard=function(card){
vm.selectedCard=card;
SpendAnalyticsService.getCardSpendTrend(card.cardId,6).then(function(trends){
vm.selectedCardTrends=trends;
}).catch(function(error){
console.error('Error loading card trends:',error);
});
};
vm.refresh=function(){
loadCardData();
};
}]);
})();