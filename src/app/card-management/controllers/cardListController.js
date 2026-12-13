(function(){
'use strict';
angular.module('creditCardApp').controller('cardListController',['cardManagementService','$scope','$filter','$state',function(cardManagementService,$scope,$filter,$state){
const vm=this;
vm.cards=[];
vm.selectedCard=null;
vm.filterCriteria='';
vm.sortOrder='cardName';
vm.loading=true;
vm.error=null;
function loadCards(){
vm.loading=true;
cardManagementService.getUserCards().then(function(cards){
vm.cards=cards;
vm.loading=false;
}).catch(function(error){
vm.error='Failed to load cards';
vm.loading=false;
});
}
vm.selectCard=function(card){
vm.selectedCard=card;
$state.go('cardDetails',{cardId:card.cardId});
};
vm.getFilteredCards=function(){
if(!vm.filterCriteria){
return vm.cards;
}
return $filter('filter')(vm.cards,vm.filterCriteria);
};
loadCards();
}]);
})();