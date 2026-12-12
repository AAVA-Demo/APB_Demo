(function(){
'use strict';
angular.module('cardManagement').controller('CardManagementController',['$scope','$routeParams','$filter','$q','UserProfileService','CardDataFactory','SpendAnalysisService',function($scope,$routeParams,$filter,$q,UserProfileService,CardDataFactory,SpendAnalysisService){
var vm=this;
vm.cards=[];
vm.selectedCard=null;
vm.spendData={};
vm.loading=true;
vm.error=null;
vm.filterText='';
vm.sortBy='cardType';
vm.init=function(){
if($routeParams.cardId){
vm.loadCardDetail($routeParams.cardId);
}else{
vm.loadCards();
}
};
vm.loadCards=function(){
vm.loading=true;
UserProfileService.getUserCardPortfolio().then(function(portfolio){
var cardPromises=[];
angular.forEach(portfolio.cards,function(card){
cardPromises.push(CardDataFactory.getCardDetails(card.cardId));
});
$q.all(cardPromises).then(function(cardDetails){
vm.cards=cardDetails;
var cardIds=cardDetails.map(function(c){return c.cardId;});
return SpendAnalysisService.getCardWiseSpend(cardIds);
}).then(function(spendData){
vm.spendData=spendData;
vm.loading=false;
},function(error){
vm.error='Failed to load card spend data.';
vm.loading=false;
});
},function(error){
vm.error='Failed to load card portfolio.';
vm.loading=false;
});
};
vm.loadCardDetail=function(cardId){
vm.loading=true;
CardDataFactory.getCardDetails(cardId).then(function(card){
vm.selectedCard=card;
return SpendAnalysisService.getCardWiseSpend([cardId]);
}).then(function(spendData){
vm.spendData=spendData;
vm.loading=false;
},function(error){
vm.error='Failed to load card details.';
vm.loading=false;
});
};
vm.getFilteredCards=function(){
var filtered=$filter('filter')(vm.cards,vm.filterText);
return $filter('orderBy')(filtered,vm.sortBy);
};
vm.getSpendForCard=function(cardId){
return vm.spendData[cardId]||{};
};
vm.init();
}]);
})();