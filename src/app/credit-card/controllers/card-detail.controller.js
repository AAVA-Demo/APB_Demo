(function(){
'use strict';
angular.module('creditCardModule').controller('CardDetailController',['CardService','$routeParams','$scope',function(CardService,$routeParams,$scope){
var vm=this;
vm.card=null;
vm.spending=null;
vm.isLoading=false;
vm.error=null;
function init(){
var cardId=$routeParams.cardId;
loadCardDetail(cardId);
loadCardSpending(cardId);
}
function loadCardDetail(cardId){
vm.isLoading=true;
CardService.getCardById(cardId).then(function(response){
vm.card=response.data;
vm.isLoading=false;
},function(error){
vm.error='Failed to load card details.';
vm.isLoading=false;
});
}
function loadCardSpending(cardId){
CardService.getCardSpending(cardId).then(function(response){
vm.spending=response.data;
},function(error){
console.error('Failed to load spending data:',error);
});
}
init();
}]);
})();