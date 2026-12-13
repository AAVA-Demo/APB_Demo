(function(){
'use strict';
angular.module('cardManagement').controller('CardManagementController',['$scope','$routeParams','$location','CardAggregationService','UserProfileService',function($scope,$routeParams,$location,CardAggregationService,UserProfileService){
var vm=this;
vm.cards=[];
vm.filteredCards=[];
vm.selectedCard=null;
vm.filterType='';
vm.filterIssuer='';
vm.sortBy='monthlySpend';
vm.compareMode=false;
vm.selectedForComparison=[];
function init(){
if($routeParams.cardId){
loadCardDetail($routeParams.cardId);
}else{
loadAllCards();
}
}
function loadAllCards(){
UserProfileService.getUserProfile().then(function(profile){
CardAggregationService.fetchAllCards().then(function(cards){
vm.cards=cards;
vm.filteredCards=cards;
applyFilters();
});
});
}
function loadCardDetail(cardId){
CardAggregationService.fetchCardById(cardId).then(function(card){
vm.selectedCard=card;
});
}
vm.applyFilters=function(){
applyFilters();
};
function applyFilters(){
vm.filteredCards=vm.cards.filter(function(card){
var typeMatch=!vm.filterType||card.cardType===vm.filterType;
var issuerMatch=!vm.filterIssuer||card.issuer===vm.filterIssuer;
return typeMatch&&issuerMatch;
});
vm.filteredCards.sort(function(a,b){
return b[vm.sortBy]-a[vm.sortBy];
});
}
vm.viewCardDetail=function(cardId){
$location.path('/cards/'+cardId);
};
vm.toggleCompareMode=function(){
vm.compareMode=!vm.compareMode;
vm.selectedForComparison=[];
};
vm.toggleCardSelection=function(card){
var index=vm.selectedForComparison.indexOf(card);
if(index>-1){
vm.selectedForComparison.splice(index,1);
}else{
vm.selectedForComparison.push(card);
}
};
vm.compareCards=function(){
if(vm.selectedForComparison.length<2){
alert('Please select at least 2 cards to compare.');
return;
}
vm.comparisonData=CardAggregationService.compareCards(vm.selectedForComparison);
};
init();
}]);
})();