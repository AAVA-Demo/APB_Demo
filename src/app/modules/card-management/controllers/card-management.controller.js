(function(){
'use strict';
angular.module('creditCard.management').controller('CardManagementController',['CardDataService','AuthService','$scope','$location',function(CardDataService,AuthService,$scope,$location){
const vm=this;
vm.cards=[];
vm.filteredCards=[];
vm.loading=true;
vm.filterText='';
vm.selectedCards=[];
function init(){
AuthService.validateUser().then(function(userId){
return CardDataService.getUserCards(userId);
}).then(function(cards){
vm.cards=cards;
vm.filteredCards=cards;
vm.loading=false;
$scope.$apply();
});
}
vm.filterCards=function(){
const text=vm.filterText.toLowerCase();
vm.filteredCards=vm.cards.filter(function(card){
return card.cardName.toLowerCase().includes(text)||card.cardType.toLowerCase().includes(text)||card.cardNumber.includes(text);
});
};
vm.selectCard=function(cardId){
$location.path('/cards/'+cardId);
};
vm.toggleCardSelection=function(card){
const idx=vm.selectedCards.indexOf(card.cardId);
if(idx>-1){
vm.selectedCards.splice(idx,1);
}else{
vm.selectedCards.push(card.cardId);
}
};
vm.isCardSelected=function(cardId){
return vm.selectedCards.indexOf(cardId)>-1;
};
init();
}]);
angular.module('creditCard.management',[]);
})();