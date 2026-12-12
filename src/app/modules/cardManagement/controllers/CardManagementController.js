(function(){
'use strict';
angular.module('cardManagementModule').controller('CardManagementController',['$scope','$routeParams','$location','CardManagementService','UserProfileService','$q',function($scope,$routeParams,$location,CardManagementService,UserProfileService,$q){
var vm=this;
vm.cards=[];
vm.selectedCard=null;
vm.spendAnalysis=null;
vm.loading=true;
vm.error=null;
vm.userId='user-12345';
vm.showAddCardForm=false;
vm.newCard={cardNumber:'',cardType:'',cardNetwork:'',creditLimit:0,expiryDate:''};
vm.loadCards=function(){
vm.loading=true;
vm.error=null;
UserProfileService.getUserProfile().then(function(profile){
vm.userId=profile.userId||vm.userId;
return CardManagementService.getAllCards(vm.userId);
}).then(function(cards){
vm.cards=cards;
vm.loading=false;
if($routeParams.cardId){
vm.selectCard($routeParams.cardId);
}
},function(error){
vm.error='Failed to load credit cards. Please try again.';
vm.loading=false;
});
};
vm.selectCard=function(cardId){
vm.loading=true;
vm.error=null;
$q.all([
CardManagementService.getCardDetails(cardId),
CardManagementService.getCardSpendAnalysis(cardId)
]).then(function(results){
vm.selectedCard=results[0];
vm.spendAnalysis=results[1];
vm.loading=false;
$location.path('/cards/'+cardId);
},function(error){
vm.error='Failed to load card details. Please try again.';
vm.loading=false;
});
};
vm.toggleAddCardForm=function(){
vm.showAddCardForm=!vm.showAddCardForm;
};
vm.addCard=function(){
if(!vm.newCard.cardNumber||!vm.newCard.cardType||!vm.newCard.creditLimit){
vm.error='Please fill all required fields.';
return;
}
vm.loading=true;
vm.error=null;
var cardData=angular.copy(vm.newCard);
cardData.userId=vm.userId;
CardManagementService.addCard(cardData).then(function(response){
vm.loadCards();
vm.showAddCardForm=false;
vm.newCard={cardNumber:'',cardType:'',cardNetwork:'',creditLimit:0,expiryDate:''};
},function(error){
vm.error='Failed to add credit card. Please try again.';
vm.loading=false;
});
};
vm.backToList=function(){
$location.path('/cards');
vm.selectedCard=null;
vm.spendAnalysis=null;
};
vm.loadCards();
}]);
})();