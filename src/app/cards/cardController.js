(function(){
'use strict';
angular.module('creditCardApp')
.controller('cardController',['$scope','cardService','userProfileService',function($scope,cardService,userProfileService){
var vm=this;
vm.loading=true;
vm.error=null;
vm.cards=[];
vm.selectedCard=null;
vm.selectedCardAnalysis=null;
vm.init=function(){
userProfileService.getUserProfile().then(function(profile){
var userId=profile.userId;
return cardService.getAllCards(userId);
}).then(function(cards){
vm.cards=cards;
vm.loading=false;
$scope.$apply();
}).catch(function(error){
vm.error=error.message||'Failed to load cards';
vm.loading=false;
$scope.$apply();
});
};
vm.selectCard=function(card){
vm.selectedCard=card;
vm.selectedCardAnalysis=null;
cardService.getCardSpendAnalysis(card.cardId).then(function(analysis){
vm.selectedCardAnalysis=analysis;
$scope.$apply();
}).catch(function(error){
vm.error='Failed to load card analysis: '+error.message;
$scope.$apply();
});
};
vm.clearSelection=function(){
vm.selectedCard=null;
vm.selectedCardAnalysis=null;
};
vm.init();
}]);
})();