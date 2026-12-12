(function(){
'use strict';
angular.module('app.cardManagement').controller('CardListController',['CardService','$scope','$location',function(CardService,$scope,$location){
const vm=this;
vm.cards=[];
vm.loading=true;
vm.error=null;
vm.selectedCardId=null;
function loadCards(){
CardService.getAllCards().then(cards=>{
vm.cards=cards;
vm.loading=false;
}).catch(error=>{
vm.error='Failed to load credit cards. Please try again.';
vm.loading=false;
});
}
vm.selectCard=function(cardId){
vm.selectedCardId=cardId;
$location.path(`/cards/${cardId}`);
};
loadCards();
}]);
})();