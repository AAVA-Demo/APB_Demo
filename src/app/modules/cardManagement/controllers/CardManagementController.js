(function(){
'use strict';
angular.module('cardManagement.module').controller('CardManagementController',['$scope','$routeParams','$location','AuthService','UserProfileService','CardDataService',function($scope,$routeParams,$location,AuthService,UserProfileService,CardDataService){
const vm=this;
vm.cards=[];
vm.selectedCards=[];
vm.showComparison=false;
vm.cardDetail=null;
vm.loading=true;
const authResult=AuthService.isAuthenticated();
if(!authResult.authenticated){window.location.href='#/login';return;}
const userId=authResult.userId;
if($routeParams.cardId){
CardDataService.getSpendAnalysis($routeParams.cardId).then(function(analysis){
vm.cardDetail=analysis;
vm.loading=false;
$scope.$apply();
});
return;}
UserProfileService.getUserCards(userId).then(function(cardIds){
return CardDataService.getCardsDetails(cardIds);
}).then(function(cards){
vm.cards=cards;
vm.loading=false;
$scope.$apply();
}).catch(function(){
vm.loading=false;
$scope.$apply();
});
vm.toggleCardSelection=function(card){
const index=vm.selectedCards.findIndex(function(c){return c.cardId===card.cardId;});
if(index>-1){vm.selectedCards.splice(index,1);}else{vm.selectedCards.push(card);}
vm.showComparison=vm.selectedCards.length>1;
};
vm.isSelected=function(card){
return vm.selectedCards.some(function(c){return c.cardId===card.cardId;});
};
vm.viewCardDetail=function(cardId){
$location.path('/cards/'+cardId);
};
}]);
})();