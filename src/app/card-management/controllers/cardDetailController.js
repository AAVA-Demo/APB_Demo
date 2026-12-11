(function(){
'use strict';
angular.module('cardManagement.module').controller('cardDetailController',['$scope','$routeParams','cardManagementService',function($scope,$routeParams,cardManagementService){
var vm=this;
vm.card=null;
vm.loading=true;
vm.error=null;
var cardId=$routeParams.cardId;
function loadCardDetail(){
vm.loading=true;
cardManagementService.getCardById(cardId).then(function(card){
vm.card=card;
$scope.selectedCard=card;
vm.loading=false;
},function(error){
vm.error='Failed to load card details';
vm.loading=false;
});
}
loadCardDetail();
}]);})();