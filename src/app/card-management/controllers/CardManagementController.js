(function(){
'use strict';
angular.module('cardManagement').controller('CardManagementController',['$scope','UserProfileService','CardDataService',function($scope,UserProfileService,CardDataService){
var vm=this;
vm.cards=[];
vm.selectedCardId=null;
vm.isLoading=true;
vm.error=null;
vm.selectCard=function(cardId){
vm.selectedCardId=cardId;
};
vm.getSelectedCard=function(){
if(!vm.selectedCardId)return null;
for(var i=0;i<vm.cards.length;i++){
if(vm.cards[i].cardId===vm.selectedCardId){
return vm.cards[i];
}
}
return null;
};
function init(){
UserProfileService.getUserProfile().then(function(profile){
return CardDataService.getCardDetails(profile.cardIds);
}).then(function(cards){
vm.cards=cards;
if(cards.length>0){
vm.selectedCardId=cards[0].cardId;
}
vm.isLoading=false;
}).catch(function(err){
vm.error='Failed to load card data. Please try again.';
vm.isLoading=false;
});
}
init();
}]);
})();