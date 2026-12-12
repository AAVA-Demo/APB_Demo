(function(){
'use strict';
angular.module('cardManagementModule').controller('CardListController',['CardManagementService','UserProfileService','$location',function(CardManagementService,UserProfileService,$location){
var vm=this;
vm.cards=[];
vm.error=null;
vm.showAddForm=false;
vm.newCard={};
function loadCards(){
UserProfileService.getUserCards().then(function(data){
vm.cards=data;
vm.error=null;
}).catch(function(err){
vm.error='Failed to load cards.';
});}
loadCards();
vm.addCard=function(){
CardManagementService.addCard(vm.newCard).then(function(response){
vm.cards.push(response);
vm.newCard={};
vm.showAddForm=false;
vm.error=null;
}).catch(function(err){
vm.error='Failed to add card.';
});};
vm.selectCard=function(card){
$location.path('/cards/'+card.cardId);
};
}]);
})();