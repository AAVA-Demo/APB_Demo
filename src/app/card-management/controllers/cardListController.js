(function(){
'use strict';
angular.module('cardManagement.module').controller('cardListController',['$scope','$location','cardManagementService','userProfileService','cardComparisonFactory',function($scope,cardManagementService,userProfileService,cardComparisonFactory){
var vm=this;
vm.cards=[];
vm.loading=true;
vm.error=null;
vm.selectedCards=[];
vm.comparisonData=null;
var userId='user123';
function loadCards(){
vm.loading=true;
userProfileService.getUserCards(userId).then(function(cardIds){
return cardManagementService.getCardDetails(cardIds);
}).then(function(cards){
vm.cards=cards;
$scope.cards=cards;
vm.loading=false;
},function(error){
vm.error='Failed to load cards';
vm.loading=false;
});
}
vm.selectCard=function(card){
var idx=vm.selectedCards.indexOf(card.cardId);
if(idx>-1){
vm.selectedCards.splice(idx,1);
}else{
vm.selectedCards.push(card.cardId);
}
};
vm.compareCards=function(){
if(vm.selectedCards.length<2){
alert('Please select at least 2 cards to compare');
return;
}
var cardsToCompare=vm.cards.filter(function(c){
return vm.selectedCards.indexOf(c.cardId)>-1;
});
vm.comparisonData=cardComparisonFactory.compare(cardsToCompare);
$scope.comparisonData=vm.comparisonData;
};
loadCards();
}]);})();