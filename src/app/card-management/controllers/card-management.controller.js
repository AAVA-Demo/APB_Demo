(function(){
'use strict';
angular.module('creditCardApp.cardManagement').controller('CardManagementController',['$scope','$routeParams','$location','CardManagementService','UserProfileFactory','AuthFactory',function($scope,$routeParams,$location,CardManagementService,UserProfileFactory,AuthFactory){
var vm=this;
vm.cards=[];
vm.selectedCard=null;
vm.loading=true;
vm.error=null;
function init(){
AuthFactory.validateAuth().then(function(authData){
vm.userId=authData.userId;
if($routeParams.cardId){
loadCardDetails($routeParams.cardId);
}else{
loadAllCards();
}
},function(error){
vm.error='Authentication failed';
vm.loading=false;
});
}
function loadAllCards(){
vm.loading=true;
CardManagementService.getAllCardsForUser(vm.userId).then(function(cards){
vm.cards=cards;
vm.loading=false;
},function(error){
vm.error='Failed to load cards';
vm.loading=false;
});
}
function loadCardDetails(cardId){
vm.loading=true;
CardManagementService.getAllCardsForUser(vm.userId).then(function(cards){
vm.cards=cards;
vm.selectedCard=CardManagementService.setSelectedCard(cardId);
if(!vm.selectedCard){
vm.error='Card not found';
}
vm.loading=false;
},function(error){
vm.error='Failed to load card details';
vm.loading=false;
});
}
vm.selectCard=function(cardId){
$location.path('/cards/'+cardId);
};
vm.backToList=function(){
$location.path('/cards');
};
init();
}]);
})();