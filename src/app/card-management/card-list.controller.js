(function(){
'use strict';
angular.module('creditCardApp').controller('CardListController',['$scope','UserProfileService','CreditCardDataFactory',function($scope,UserProfileService,CreditCardDataFactory){
var vm=this;
vm.cards=[];
vm.loading=true;
vm.error=null;
vm.selectedCard=null;
vm.selectCard=function(card){
vm.selectedCard=card;
};
function init(){
vm.loading=true;
UserProfileService.getUserProfile().then(function(profile){
return CreditCardDataFactory.getCards(profile.cardIds);
}).then(function(cards){
if(cards.length>20){
vm.error='Maximum 20 cards supported. Displaying first 20.';
cards=cards.slice(0,20);
}
vm.cards=cards;
$scope.cards=cards;
vm.loading=false;
},function(error){
vm.error='Failed to load credit cards';
vm.loading=false;
});
}
init();
}]);
})();