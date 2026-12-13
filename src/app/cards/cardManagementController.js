(function(){
'use strict';
angular.module('creditCardApp').controller('CardManagementController',['CardService','$scope','$location','$routeParams',function(CardService,$scope,$location,$routeParams){
const vm=this;
vm.isLoading=true;
vm.error=null;
vm.cardList=null;
vm.selectedCard=null;
vm.init=function(){
if($routeParams.cardId){
vm.loadCardDetails($routeParams.cardId);
}else{
vm.loadCards();
}
};
vm.loadCards=function(){
vm.isLoading=true;
CardService.getAllCards().then(function(data){
vm.cardList=data;
vm.isLoading=false;
}).catch(function(error){
vm.error='Failed to load cards';
vm.isLoading=false;
});
};
vm.selectCard=function(cardId){
CardService.setActiveCard(cardId).then(function(){
$location.path('/cards/'+cardId);
}).catch(function(error){
vm.error='Failed to select card';
});
};
vm.loadCardDetails=function(cardId){
vm.isLoading=true;
CardService.getCardDetails(cardId).then(function(card){
vm.selectedCard=card;
vm.isLoading=false;
}).catch(function(error){
vm.error='Failed to load card details';
vm.isLoading=false;
});
};
vm.backToList=function(){
$location.path('/cards');
};
vm.init();
}]);
})();