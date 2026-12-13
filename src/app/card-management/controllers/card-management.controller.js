(function(){
'use strict';
angular.module('cardManagement').controller('CardManagementController',['$scope','$routeParams','$location','CardDetailService','CardSelectionService','AuthFactory',function($scope,$routeParams,$location,CardDetailService,CardSelectionService,AuthFactory){
var vm=this;
vm.cards=[];
vm.selectedCardDetail=null;
vm.loading=true;
vm.error=null;
vm.isListView=!$routeParams.cardId;
function init(){
if(!AuthFactory.isAuthenticated()){
AuthFactory.setAuthToken('mock-token-12345');
}
if(vm.isListView){
loadAllCards();
}else{
loadCardDetail($routeParams.cardId);
}
}
function loadAllCards(){
CardDetailService.getAllCards().then(function(cards){
vm.cards=cards;
vm.loading=false;
},function(error){
vm.error='Failed to load cards';
vm.loading=false;
console.error('Card load error:',error);
});
}
function loadCardDetail(cardId){
CardDetailService.getCardDetails(cardId).then(function(cardDetail){
vm.selectedCardDetail=cardDetail;
vm.loading=false;
},function(error){
vm.error='Failed to load card details';
vm.loading=false;
console.error('Card detail error:',error);
});
}
vm.selectCard=function(cardId){
CardSelectionService.setSelectedCard(cardId);
$location.path('/cards/'+cardId);
};
vm.backToList=function(){
CardSelectionService.clearSelection();
$location.path('/cards');
};
init();
}]);
})();