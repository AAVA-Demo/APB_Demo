(function(){
'use strict';
angular.module('creditCardApp').controller('CardManagementController',['CardManagementService','$scope',function(CardManagementService,$scope){
var vm=this;
vm.cards=[];
vm.loading=true;
vm.error=null;
vm.selectedCards=[];
var userId='user123';
function loadCards(){
vm.loading=true;
vm.error=null;
CardManagementService.getAllCards(userId).then(function(cards){
vm.cards=cards;
vm.loading=false;
},function(error){
vm.error='Failed to load card management data';
vm.loading=false;
});
}
vm.toggleCardSelection=function(card){
var idx=vm.selectedCards.indexOf(card.cardId);
if(idx>-1){vm.selectedCards.splice(idx,1);}else{vm.selectedCards.push(card.cardId);}
};
vm.isSelected=function(card){
return vm.selectedCards.indexOf(card.cardId)>-1;
};
loadCards();
}]);
})();