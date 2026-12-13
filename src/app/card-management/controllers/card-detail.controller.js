(function(){
'use strict';
angular.module('creditCard.management').controller('CardDetailController',['$scope','$routeParams','$location','CardService',function($scope,$routeParams,$location,CardService){
var vm=this;
vm.card=null;
vm.loading=true;
vm.error=null;
vm.goBack=goBack;
function init(){
var cardId=$routeParams.cardId;
if(!cardId){
vm.error='Invalid card ID';
vm.loading=false;
return;
}
loadCardDetail(cardId);
}
function loadCardDetail(cardId){
vm.loading=true;
vm.error=null;
CardService.getCardById(cardId).then(function(card){
vm.card=card;
vm.loading=false;
}).catch(function(err){
vm.error='Failed to load card details. Please try again.';
vm.loading=false;
});
}
function goBack(){
$location.path('/cards');
}
init();
}]);
})();